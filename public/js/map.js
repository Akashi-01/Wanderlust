maptilersdk.config.apiKey = mapToken;

const map = new maptilersdk.Map({
  container: 'map', // container's id or the HTML element in which the SDK will render the map
  style: maptilersdk.MapStyle.STREETS,
  center: listingCoords, // [lng, lat] from server
  zoom: 9 // starting zoom
});

new maptilersdk.Marker({color: "red"})
.setLngLat(listingCoords)
.setPopup(new maptilersdk.Popup({offset: 25,})
.setHTML(`<h4>${listingTitle}</h4><p>Exact location provided after booking</p>`))
.addTo(map);
