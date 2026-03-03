const Listing = require("../models/listing");
const maptilerClient = require("@maptiler/client");

maptilerClient.config.apiKey = process.env.MAP_TOKEN;

module.exports.index =  async(req,res) =>{
    const allListings = await Listing.find({});
    res.render("listings/index.ejs" ,{allListings});
};

module.exports.renderNewForm = (req, res) =>{
    res.render("listings/new.ejs");
};

async function geocodeLocation(location, country) {
    const geocodeQuery = [location, country].filter(Boolean).join(", ");
    if (!geocodeQuery) return null;
    try {
        const response = await maptilerClient.geocoding.forward(geocodeQuery, { limit: 1 });
        if (response?.features?.length > 0) {
            return response.features[0].geometry.coordinates; // [lng, lat]
        }
    } catch (err) {
        console.log("MapTiler geocoding error:", err);
    }
    return null;
}

module.exports.showListing = async(req,res) =>{
    let {id} = req.params;
    const listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path : "author",
            }}
        )
        .populate("owner");
    if(!listing){
        req.flash("error","Listing you requested for does not exist!");
        res.redirect("/listings");
    }
    let coordinates = listing.geometry?.coordinates;
    if (!coordinates && listing.location && listing.country) {
        coordinates = await geocodeLocation(listing.location, listing.country);
        if (coordinates) {
            listing.geometry = { type: "Point", coordinates };
            await listing.save();
        }
    }
    res.render("listings/show.ejs", {listing});
};

module.exports.createListing = async(req, res, next) =>{
        // let {title, description, image, price, location, country} = req.body;
        // if(!req.body.listing){
        //     throw new ExpressError(400, "Send valid data for listing") ;
        // }
        const listingData = req.body.listing || req.body;
        const location = (listingData.location || req.body["listing[location]"] || "").toString().trim();
        const country = (listingData.country || req.body["listing[country]"] || "").toString().trim();
        const coordinates = await geocodeLocation(location, country);
        let url = req.file.path;
        let filename = req.file.filename;
        
        const newListing = new Listing(req.body.listing);
        newListing.owner = req.user._id;
        newListing.image = {url, filename};
        if (coordinates) {
            newListing.geometry = {
                type: "Point",
                coordinates,
            };
        }
        await newListing.save();
        req.flash("success","New Listing Created!");
        res.redirect("/listings");
    };

module.exports.renderEditForm = async(req,res) =>{
    let{id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error","Listing you requested for does not exist!");
        res.redirect("/listings");
    }
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload","/upload/w_250");
    res.render("listings/edit.ejs" , {listing, originalImageUrl});
};

module.exports.updateListing =  async(req, res) =>{
    let {id} = req.params;
    const listingData = req.body.listing || req.body;
    let listing = await Listing.findByIdAndUpdate(id, {...listingData}, { new: true });
    
    if(typeof(req.file) !== "undefined"){
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = {url, filename};
        await listing.save();
    }

    const location = (listingData.location || req.body["listing[location]"] || "").toString().trim();
    const country = (listingData.country || req.body["listing[country]"] || "").toString().trim();
    if (location || country) {
        const coordinates = await geocodeLocation(location, country);
        if (coordinates) {
            listing.geometry = { type: "Point", coordinates };
            await listing.save();
        }
    }

    req.flash("success" , "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async(req, res) =>{
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
    };