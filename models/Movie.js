// models/Movie.js
const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  text: { type: String, required: true, trim: true },
  createdAt: { type: Date, default: Date.now }
});

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    director: String,
    year: Number,
    description: String,
    genre: String,    
    thumbnail: String,   
    background: String,  

    comments: [commentSchema]
  },
  { timestamps: true }
);


module.exports = mongoose.model("Movie", movieSchema);
