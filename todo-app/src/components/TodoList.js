import React from "react";

const TodoList = ({ tasks, toggleComplete, deleteTask, filter }) => {
  const filteredTasks = tasks.filter(task => {
    if(filter === "all") return true;
    if(filter === "completed") return task.completed;
    if(filter === "pending") return !task.completed;
    return true;
  });

  return (
    <div>
      {filteredTasks.map((task, index) => (
        <div key={index} style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          border: "1px solid gray",
          padding: "10px",
          marginBottom: "10px"
        }}>
          <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>
            {task.text}
          </span>
          <div>
            <button onClick={() => toggleComplete(index)}>
              {task.completed ? "Undo" : "Complete"}
            </button>
            <button onClick={() => {
              if(window.confirm("Are you sure you want to delete this task?")) {
                deleteTask(index);
              }
            }} style={{ marginLeft: "10px" }}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TodoList;
