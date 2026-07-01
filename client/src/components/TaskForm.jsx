import { useState, useEffect } from "react";
import API from "../services/api";

function TaskForm({ fetchTasks, editTask, setEditTask }) {
  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "Pending",
    priority: "Medium",
  });

  useEffect(() => {
    if (editTask) {
      setTask({
        title: editTask.title,
        description: editTask.description,
        status: editTask.status,
        priority: editTask.priority,
      });
    }
  }, [editTask]);

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!task.title.trim()) {
      alert("Please enter a title.");
      return;
    }

    if (!task.description.trim()) {
      alert("Please enter a description.");
      return;
    }

    try {
      if (editTask) {
        // Update existing task
        await API.put(`/tasks/${editTask._id}`, task);

        alert("Task Updated Successfully!");

        setEditTask(null);
      } else {
        // Create new task
        await API.post("/tasks", task);

        alert("Task Added Successfully!");
      }

      setTask({
        title: "",
        description: "",
        status: "Pending",
        priority: "Medium",
      });

      fetchTasks();
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-800 p-6 rounded-xl mb-8 shadow-lg"
    >
      <h2 className="text-2xl font-bold text-white mb-4">
        {editTask ? "✏️ Update Task" : "➕ Add New Task"}
      </h2>

      <input
        required
        type="text"
        name="title"
        placeholder="Enter Task Title"
        value={task.title}
        onChange={handleChange}
        className="w-full p-3 rounded mb-3 text-black"
      />

      <textarea
        required
        name="description"
        placeholder="Enter Task Description"
        value={task.description}
        onChange={handleChange}
        className="w-full p-3 rounded mb-3 text-black"
      />

      <select
        name="status"
        value={task.status}
        onChange={handleChange}
        className="w-full p-3 rounded mb-3 text-black"
      >
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <select
        name="priority"
        value={task.priority}
        onChange={handleChange}
        className="w-full p-3 rounded mb-3 text-black"
      >
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <button
        type="submit"
        className={`w-full py-3 rounded font-bold ${
          editTask
            ? "bg-blue-600 hover:bg-blue-700"
            : "bg-green-600 hover:bg-green-700"
        }`}
      >
        {editTask ? "Update Task" : "Add Task"}
      </button>
    </form>
  );
}

export default TaskForm;