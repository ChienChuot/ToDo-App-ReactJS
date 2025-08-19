import "./App.css";
import React, { useEffect, useState } from "react";

function App() {
  const [date, setDate] = useState(new Date());

  // useEffect để update thời gian mỗi giây
  useEffect(() => {
    const timer = setInterval(() => setDate(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // 1) State quản lý input và danh sách todo
  const [taskInput, setTaskInput] = useState("");
  const [todos, setTodos] = useState([]);

  // 2) Hàm thêm todo
  const addTodo = () => {
    if (taskInput.trim() === "") {
      alert("⚠️ Vui lòng nhập công việc!");
      return;
    }
    setTodos([...todos, taskInput]);
    setTaskInput("");
  };
  // 3) Hàm xoá todo
  const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div>
      <header>
        <p>{date.toLocaleString()}</p>
      </header>
      <h1>✅ Todo List App</h1>
      {/* Ô nhập task */}
      <input
        type="text"
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
        placeholder="Nhập công việc..."
      ></input>
      <button onClick={addTodo}>
        Thêm
      </button>
      {/* Danh sách todos */}
      <ul>
        {todos.map((item, index) => (
          <li key={index}>
            <span>{item}</span>
            <button onClick={() => deleteTodo(index)}>
              ❌ Xoá
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
