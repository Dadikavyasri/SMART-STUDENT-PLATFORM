const Assignment = require("../models/Assignment");

// Create Assignment
const createAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.create(
      req.body
    );

    res.status(201).json(assignment);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// Get All Assignments
const getAssignments = async (req, res) => {
  try {

    const assignments =
      await Assignment.find();

    res.status(200).json(assignments);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  createAssignment,
  getAssignments,
};