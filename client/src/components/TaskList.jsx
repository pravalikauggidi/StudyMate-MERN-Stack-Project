
function TaskList({ tasks, onDeleteTask, onToggleTask, onEditTask }) {
  if (tasks.length === 0) {
    return (
      <div className="task-list">
        <h2>My Study Tasks</h2>
        <p>No tasks yet. Add your first study task!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      <h2>My Study Tasks</h2>

      <div className="task-grid">
        {tasks.map((task) => (
          <div className="task-card" key={task.id}>
            <div className="task-header">
              <h3>{task.title}</h3>

              <span
                className={
                  task.status === "Completed"
                    ? "status completed"
                    : "status pending"
                }
              >
                {task.status || "Pending"}
              </span>
            </div>

            <p><strong>Subject:</strong> {task.subject}</p>
            <p><strong>Due Date:</strong> {task.dueDate}</p>

            <div className="task-actions">
              <button
                onClick={() => onToggleTask(task)}
                className="complete-btn"
              >
                {task.status === "Completed"
                  ? "Mark Pending"
                  : "Complete"}
              </button>

              <button
                onClick={() => onEditTask(task)}
                className="edit-btn"
              >
                Edit
              </button>

              <button
                onClick={() => onDeleteTask(task.id)}
                className="delete-btn"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskList;
