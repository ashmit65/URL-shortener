import express from "express";
import connectDB from "./src/config/mongo-config.js";
import dotenv from "dotenv";
import short_url from "./src/routes/short_url.routes.js";

dotenv.config({ path: "./.env" });

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// POST /api/create handled inside short_url router
app.use("/api/create", short_url);

app.get("/:id",redirectFromShortUrl)

const start = async () => {
  try {
    await connectDB();
    app.listen(3000, () => {
      console.log("Server is Running @ http://localhost:3000");
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
};

start();

/*
GET - redirect
POST - Create short URL 
*/