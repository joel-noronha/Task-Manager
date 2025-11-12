const Task = require("../models/Task");

//get All Tasks
const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find({});
    res.status(200).json({ tasks });
  } catch (err) {
    res.status(500).json({ msg: "items not found" });
  }
};

//get One Task
const getTask = async (req, res) => {
  try {
    const { id: TaskID } = req.params;
    const task = await Task.findOne({ _id: TaskID });
    if (!task) {
      return res.status(404).json({ msg: "No Task with ID" });
    }
    res.status(200).send({ task });
  } catch (err) {
    res.status(500).json({ msg: err });
  }
};

//create Task
const createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json({ task });
  } catch (err) {
    res.status(500).json({ msg: err });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id: TaskID } = req.params;
    const task = await Task.findOneAndDelete({ _id: TaskID });
    if (!task) {
      return res.status(404).json({ msg: "No Task with ID" });
    }
    res.status(200).send({ msg: "Task Deleted" });
  } catch (err) {
    res.status(500).json({ msg: err });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id: TaskID } = req.params;
    const task = await Task.findOneAndUpdate({ _id: TaskID }, req.body, {
      new: true,
      runValidators: true,
    });
    if (!task) {
      return res.status(404).json({ msg: "No Task with ID" });
    }
    res.status(200).json({ task });
  } catch (err) {
    res.status(500).json({ msg: err });
  }
};

module.exports = {
  getAllTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
};
