const TodoItem = ({ task, deleteTask }) => {
  return (
    <div
      className="container my-3 shadow p-3 mb-5 rounded"
      style={{ backgroundColor: "#D4F6FF", display: "flex", justifyContent: "space-between", alignItems: "center" }}
    >
      {/* Left column */}
      <div>
        <h3>{task.title}</h3>
        <p><em>{task.description}</em></p>
      </div>

      {/* Right column */}
      <div style={{ textAlign: "right" }}>
        {task.date && <p><strong>Date:</strong> {task.date}</p>}
        {task.time && <p><strong>Time:</strong> {task.time}</p>}
      </div>
        <button
          className="btn btn-sm btn-outline-danger"
          onClick={() => deleteTask(task)}
        >
          Delete Task
        </button>
    </div>
  );
};

export default TodoItem;
