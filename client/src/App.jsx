
import { useEffect, useState } from "react";
import axios from "axios";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";
import "./App.css";

const API_URL = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("Soonest");

  // Fetch tasks from MongoDB
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API_URL);

      const formattedTasks = response.data.map((task) => ({
        ...task,
        id: task._id
      }));

      setTasks(formattedTasks);
    } catch (err) {
      console.error("Error fetching tasks:", err);
      setError(
        "Unable to load tasks. Please check your server connection."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add or update a task
  const handleAddTask = async (taskData) => {
    try {
      if (editingTask) {
        await axios.put(`${API_URL}/${editingTask.id}`, taskData);
        setEditingTask(null);
      } else {
        await axios.post(API_URL, taskData);
      }

      await fetchTasks();
    } catch (err) {
      console.error("Error saving task:", err);
      alert("Could not save task. Please check the backend.");
    }
  };

  // Delete a task
  const handleDeleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      await fetchTasks();
    } catch (err) {
      console.error("Error deleting task:", err);
      alert("Could not delete task.");
    }
  };

  // Mark task as completed or pending
  const handleToggleTask = async (task) => {
    try {
      const newStatus =
        task.status === "Completed" ? "Pending" : "Completed";

      await axios.put(`${API_URL}/${task.id}`, {
        ...task,
        status: newStatus
      });

      await fetchTasks();
    } catch (err) {
      console.error("Error updating task status:", err);
      alert("Could not update task status.");
    }
  };

  // Edit a task
  const handleEditTask = (task) => {
    setEditingTask(task);
  };

  // Dashboard calculations
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const progressPercentage =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  // Search and filter tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "All" ||
      (filter === "Pending" && task.status !== "Completed") ||
      (filter === "Completed" && task.status === "Completed");

    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.subject.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  // Sort tasks by due date
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortOrder === "Soonest") {
      return new Date(a.dueDate) - new Date(b.dueDate);
    }

    return new Date(b.dueDate) - new Date(a.dueDate);
  });

  return (
    <div className="app">
      
<header className="header">
</header>


      <main className="container">

        {/* Dashboard */}
        <section className="dashboard">
          <div className="stat-card">
            <h3>Total Tasks</h3>
            <p>{totalTasks}</p>
          </div>

          <div className="stat-card">
            <h3>Pending</h3>
            <p>{pendingTasks}</p>
          </div>

          <div className="stat-card">
            <h3>Completed</h3>
            <p>{completedTasks}</p>
          </div>
        </section>

        {/* Progress Bar */}
        <section className="progress-card">
          <div className="progress-heading">
            <div>
              <h2>Study Progress</h2>
              <p>Keep going! Every completed task counts.</p>
            </div>

            <span className="progress-percent">
              {progressPercentage}%
            </span>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>

          <div className="progress-footer">
            <span>{completedTasks} completed</span>
            <span>{pendingTasks} remaining</span>
          </div>
        </section>

        {/* Add / Edit Task Form */}
        <TaskForm
          onAddTask={handleAddTask}
          editingTask={editingTask}
          setEditingTask={setEditingTask}
        />

        {/* Search, Sort and Filter */}
        <div className="filter-section">
          <div>
            <h2>My Tasks</h2>
            <p>Manage and track your study activities.</p>
          </div>

          <input
            type="text"
            className="task-search"
            placeholder="Search by task title or subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="sort-select"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="Soonest">
              Due Date: Earliest First
            </option>
            <option value="Latest">
              Due Date: Latest First
            </option>
          </select>

          <div className="filter-buttons">
            {["All", "Pending", "Completed"].map((item) => (
              <button
                key={item}
                className={
                  filter === item
                    ? "filter-btn active"
                    : "filter-btn"
                }
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Loading Message */}
        {loading && (
          <p className="message-text">
            Loading your study tasks...
          </p>
        )}

        {/* Error Message */}
        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        {/* Task List */}
        {!loading && !error && (
          <TaskList
            tasks={sortedTasks}
            onDeleteTask={handleDeleteTask}
            onToggleTask={handleToggleTask}
            onEditTask={handleEditTask}
          />
        )}

      </main>
    </div>
  );
}

export default App;
