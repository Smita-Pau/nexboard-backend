const Task = require("../models/Task");
const Project = require("../models/Project");

// DASHBOARD STATS
exports.getDashboardStats = async (req, res) => {
  try {
    const totalTasks = await Task.countDocuments();

    const completedTasks = await Task.countDocuments({
      status: "done",
    });

    const inProgressTasks = await Task.countDocuments({
      status: "inprogress",
    });

    const todoTasks = await Task.countDocuments({
      status: "todo",
    });

    const totalProjects = await Project.countDocuments();

    res.json({
      totalTasks,
      completedTasks,
      inProgressTasks,
      todoTasks,
      totalProjects,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};