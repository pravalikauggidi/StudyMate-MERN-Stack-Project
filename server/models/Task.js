
import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },

  subject: {
    type: String,
    required: true,
    trim: true
  },

  dueDate: {
    type: String,
    required: true
  },

  status: {
    type: String,
    enum: ["Pending", "Completed"],
    default: "Pending"
  }
});

const Task = mongoose.model("Task", taskSchema);

export default Task;
