const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const userRoutes = require("./routes/user");
const movieRoutes = require("./routes/movie");

const app = express();

const corsOptions = {
    origin: [
        'https://fitness-febcaw1g8-iglesiakrisha1607-8031s-projects.vercel.app',
        'https://https://movie-app-86pv5mzuh-iglesiakrisha1607-8031s-projects.vercel.app',
        'http://localhost:3000',
        'http://localhost:8000'
    ],
    credentials: true,
    optionsSuccessStatus: 200
};

app.use(cors());

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1); 
  });

const port = process.env.PORT || 4000;

app.use("/users", userRoutes);
app.use("/movies", movieRoutes);
app.use("/images", express.static(path.join(__dirname, "public/images")));

app.listen(port, () => console.log(`Server running on port ${port}`));
