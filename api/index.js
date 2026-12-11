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

const NON_DB_PATHS = new Set(["/", "/api-docs", "/api-docs/", "/api-docs.json"]);

module.exports = async (req, res) => {
  const path = (req.url || "").split("?")[0];

  if (!NON_DB_PATHS.has(path) && mongoose.connection.readyState !== 1) {
    try {
      if (!connectionPromise) {
        connectionPromise = connectDB().catch((err) => {
          connectionPromise = null;
          throw err;
        });
      }
      await connectionPromise;
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: "Database connection failed. Check MONGODB_URL in Vercel Environment Variables.",
        error: err.message,
      });
    }
  }

  return app(req, res);
};
