import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);
  

  // Add task
  function addTask() {
    if (task.trim() !== "") {
      setList([...list, { text: task, done: false }]);
      setTask("");
    } else {
      alert("Please enter a task!");
    }
  }

  // Toggle complete
  function toggleTask(index) {
    const updated = [...list];
    updated[index].done = !updated[index].done;
    setList(updated);
  }

  // Delete task
  function deleteTask(index) {
    const updated = list.filter((_, i) => i !== index);
    setList(updated);
  }

  return (
    <div className="container">
      <h1>📝 To-Do List</h1>

      <div className="input-area">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a task"
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul>
        {list.map((item, index) => (
          <li key={index} className={item.done ? "done" : ""}>
            <span onClick={() => toggleTask(index)}>{item.text}</span>
            <button onClick={() => deleteTask(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
