const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");
const Enrollment = require("../models/Enrollment");

// 🧑‍🏫 GET ALL PENDING REQUESTS
router.get("/pending", verifyToken, async (req, res) => {
  try {
    const data = await Enrollment.find({ status: "pending" })
      .populate("userId")
      .populate("courseId");

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ APPROVE STUDENT
router.put("/approve/:id", verifyToken, async (req, res) => {
  try {
    const updated = await Enrollment.findByIdAndUpdate(
      req.params.id,
      {
        status: "approved",
        progress: 100,
        feedback: "Approved by trainer",
      },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ❌ REJECT STUDENT
router.put("/reject/:id", verifyToken, async (req, res) => {
  try {
    const { feedback } = req.body;

    const updated = await Enrollment.findByIdAndUpdate(
      req.params.id,
      {
        status: "rejected",
        feedback,
      },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;