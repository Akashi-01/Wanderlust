# 🌍 Wanderlust – Full Stack Travel Listing Web App

Wanderlust is a full-stack travel listing platform where users can browse, create, review, and manage vacation listings such as villas, apartments, and unique stays. Travelers can explore destinations, and hosts can share their own properties.

## Features

- Browse travel listings from multiple locations
- Add, edit, and delete listings with images, price, and description
- User authentication (Signup / Login / Logout)
- Add reviews and ratings for listings
- Location-based listing display with map integration
- Image upload support via Cloudinary
- Server-side validation and centralized error handling

## Tech Stack

**Frontend:** HTML5, CSS3, Bootstrap, EJS (Embedded JavaScript Templates)

**Backend:** Node.js, Express.js

**Database:** MongoDB, Mongoose

**Other Tools:**
- Passport.js — Authentication
- Cloudinary & Multer — Image upload and storage
- Express Session & Connect Mongo — Session management
- Connect Flash — Flash messaging
- Joi — Input validation
- MapTiler SDK — Map and location display

## Getting Started

### Prerequisites

- Node.js (v22.18.0 or later recommended)
- MongoDB Atlas account (or a local MongoDB instance)
- Cloudinary account (for image uploads)
- MapTiler API key (for maps)

### Installation

```bash
git clone https://github.com/Akashi-01/Wanderlust.git
cd Wanderlust
npm install
```

### Environment Variables

Create a `.env` file in the root directory and add the following:

```
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
MAP_TOKEN=your_maptiler_api_key
```

### Running the App

```bash
node app.js
```

The server will start on `http://localhost:8080`.

## License

This project is intended for educational and portfolio purposes.
