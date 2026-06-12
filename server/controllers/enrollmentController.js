const Enrollment = require("../models/Enrollment");

// ENROLL IN COURSE
const enrollCourse = async (req, res) => {
  try {
    const studentId = req.user.id;
    const { courseId } = req.body;

    // check already enrolled
    const already = await Enrollment.findOne({
      studentId,
      courseId,
    });

    if (already) {
      return res.status(400).json({
        message: "Already enrolled",
      });
    }

    const enrollment = await Enrollment.create({
      studentId,
      courseId,
    });

    res.status(201).json({
      message: "Enrolled successfully",
      enrollment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET MY COURSES
const getMyCourses = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      studentId: req.user.id,
    }).populate("courseId");

    res.json(enrollments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  enrollCourse,
  getMyCourses,
};