import { useState, useEffect } from "react";
import API from "./services/api";
import TaskForm from "./components/TaskForm";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data.tasks);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTask = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredTasks = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-900 text-white px-4 py-6 md:px-8">
      <h1 className="text-3xl md:text-5xl font-bold text-center mb-8">
        🚀 MERN Task Tracker
      </h1>

      <div className="max-w-3xl mx-auto mb-6">
        <TaskForm
          fetchTasks={fetchTasks}
          editTask={editTask}
          setEditTask={setEditTask}
        />
      </div>

      <div className="max-w-3xl mx-auto mb-8">
        <input
          type="text"
          placeholder="🔍 Search Tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 rounded-lg text-black"
        />
      </div>

      {filteredTasks.length === 0 ? (
        <p className="text-center text-lg">No Tasks Found</p>
      ) : (
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTasks.map((task) => (
            <div
              key={task._id}
              className="bg-slate-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition duration-300"
            >
              <h2 className="text-2xl font-bold">{task.title}</h2>

              <p className="mt-3 text-gray-300">
                {task.description}
              </p>

              <p className="mt-4">
                <strong>Status:</strong>{" "}
                <span
                  className={`px-2 py-1 rounded text-sm ${
                    task.status === "Completed"
                      ? "bg-green-600"
                      : task.status === "In Progress"
                      ? "bg-yellow-500"
                      : "bg-red-600"
                  }`}
                >
                  {task.status}
                </span>
              </p>

              <p className="mt-2">
                <strong>Priority:</strong>{" "}
                <span
                  className={`px-2 py-1 rounded text-sm ${
                    task.priority === "High"
                      ? "bg-red-600"
                      : task.priority === "Medium"
                      ? "bg-yellow-500"
                      : "bg-green-600"
                  }`}
                >
                  {task.priority}
                </span>
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <button
                  onClick={() => setEditTask(task)}
                  className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-lg w-full"
                >
                  ✏️ Edit
                </button>

                <button
                  onClick={() => deleteTask(task._id)}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg w-full"
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;