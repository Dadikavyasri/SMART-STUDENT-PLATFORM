const express = require("express");

const router = express.Router();

const {
  createCourse,
  getCourses,
} = require("../controllers/courseController");

const verifyToken = require("../middleware/authMiddleware");

router.post("/", verifyToken, createCourse);
router.get("/", verifyToken, getCourses);

module.exports = router;