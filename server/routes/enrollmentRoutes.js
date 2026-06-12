const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/authMiddleware");
const Enrollment = require("../models/Enrollment");


// 📚 ENROLL COURSE
router.post("/enroll", verifyToken, async (req, res) => {
  try {
    const { courseId } = req.body;

    const exists = await Enrollment.findOne({
      userId: req.user.id,
      courseId,
    });

    if (exists) {
      return res.status(400).json({ message: "Already Enrolled" });
    }

    const enrollment = await Enrollment.create({
      userId: req.user.id,
      courseId,
    });

    res.json({ message: "Enrolled Successfully", enrollment });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// 📚 MY COURSES (THIS IS YOUR QUESTION)
router.get("/my-courses", verifyToken, async (req, res) => {
  try {
    const data = await Enrollment.find({
      userId: req.user.id,
    }).populate("courseId");

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;