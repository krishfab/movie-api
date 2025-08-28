const express = require("express");
const router = express.Router();
const movieController = require("../controller/movie");
const { verify, verifyAdmin } = require("../auth");

// ===== ADMIN ONLY =====
router.post("/addMovie", verify, verifyAdmin, movieController.addMovie);
router.put("/updateMovie/:movieId", verify, verifyAdmin, movieController.updateMovie);
router.delete("/deleteMovie/:movieId", verify, verifyAdmin, movieController.deleteMovie);

// ===== PUBLIC (no login required) =====
router.get("/getMovie", movieController.getMovies);
router.get("/getMovie/:movieId", movieController.getMovie);

// ===== AUTHENTICATED USERS =====
// Add comment 
router.post("/addComment/:movieId", verify, movieController.addComment);
// Get comments
router.get("/getComments/:movieId", movieController.getComments);

module.exports = router;
