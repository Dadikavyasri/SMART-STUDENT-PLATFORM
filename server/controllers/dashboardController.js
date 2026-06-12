const Course = require("../models/Course");
const Assignment = require("../models/Assignment");
const Job = require("../models/Job");
const User = require("../models/User");

const getDashboardStats = async (req, res) => {
  try {
    const courses = await Course.countDocuments();
    const assignments = await Assignment.countDocuments();
    const jobs = await Job.countDocuments();

    const users = await User.countDocuments();

    const trainers = await User.countDocuments({
      role: "Trainer",
    });

    const students = await User.countDocuments({
      role: "Student",
    });

    res.json({
      courses,
      assignments,
      jobs,
      users,
      trainers,
      students,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};