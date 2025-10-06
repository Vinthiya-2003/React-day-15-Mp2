import React, { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { useLocalStorage } from "./hooks/useLocalStorage";

const App = () => {
  const [tasks, setTasks] = useLocalStorage("todoTasks", []);
  const [filter, setFilter] = useState("all");

  const addTask = (text) => {
    setTasks([...tasks, { text, completed: false }]);
  };

  const toggleComplete = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h1>Todo List Application</h1>
      <TodoForm addTask={addTask} />
      <div style={{ marginBottom: "10px" }}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")} style={{ marginLeft: "5px" }}>Completed</button>
        <button onClick={() => setFilter("pending")} style={{ marginLeft: "5px" }}>Pending</button>
      </div>
      <TodoList tasks={tasks} toggleComplete={toggleComplete} deleteTask={deleteTask} filter={filter} />
    </div>
  );
};

export default App;
