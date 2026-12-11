const mongoose = require("mongoose");
const { v2: cloudinary } = require("cloudinary");
const app = require("../app");
const connectDB = require("../src/config/db");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

let connectionPromise = null;

module.exports = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    if (!connectionPromise) {
      connectionPromise = connectDB().catch((err) => {
        connectionPromise = null;
        throw err;
      });
    }
    await connectionPromise;
  }

  return app(req, res);
};
