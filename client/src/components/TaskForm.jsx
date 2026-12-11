
import { useEffect, useState } from "react";

function TaskForm({ onAddTask, editingTask, setEditingTask }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setSubject(editingTask.subject);
      setDueDate(editingTask.dueDate);
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !subject.trim() || !dueDate) {
      alert("Please fill in all fields.");
      return;
    }

    onAddTask({
      title: title.trim(),
      subject: subject.trim(),
      dueDate
    });

    setTitle("");
    setSubject("");
    setDueDate("");
  };

  const handleCancel = () => {
    setEditingTask(null);
    setTitle("");
    setSubject("");
    setDueDate("");
  };

  return (
    <div className="form-card">
      <div className="form-heading">
        <div>
          <span className="form-label">STAY ORGANIZED</span>
          <h2>{editingTask ? "Update Your Task" : "Create a New Task"}</h2>
          <p>Plan your learning and stay on track.</p>
        </div>
        <div className="form-icon">✏️</div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">

          <div className="form-group">
            <label>Task Title</label>
            <input
              type="text"
              placeholder="e.g. Complete Java OOP concepts"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Subject</label>
            <input
              type="text"
              placeholder="e.g. Java Programming"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          <div className="form-group date-group">
            <label>Due Date</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

        </div>

        <div className="form-actions">
          {editingTask && (
            <button
              type="button"
              className="cancel-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>
          )}

          <button type="submit" className="add-task-btn">
            {editingTask ? "Update Task" : "+ Add Task"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default TaskForm;
