import { useState, useEffect } from "react";
import "./index.css";

const addSound = new Audio(process.env.PUBLIC_URL + "/sounds/add.mp3");
const doneSound = new Audio(process.env.PUBLIC_URL + "/sounds/done.mp3");

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem("tasks");
    try {
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editedText, setEditedText] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAdd = () => {
    if (task.trim() === "") return;
    const newTask = { id: Date.now(), text: task, completed: false };
    setTasks([...tasks, newTask]);
    setTask("");
    addSound.play();
  };

  const toggleCompletion = (id) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          if (!t.completed) {
            doneSound.play(); // Only play when marking as done
          }
          return { ...t, completed: !t.completed };
        }
        return t;
      })
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true;
  });

  return (
    <div className="container">
      <div className={`app ${darkMode ? "dark" : ""}`}>
        <button
          className="toggle-btn dark-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

        <h1>💟 To-Do List</h1>

        <div className="input-section">
          <input
            type="text"
            placeholder="Enter your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button onClick={handleAdd}>Add</button>
        </div>

        <ul className="task-list">
          {filteredTasks.map((t) => (
            <li key={t.id} className="taskItem">
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleCompletion(t.id)}
              />

              {editingId === t.id ? (
                <input
                  type="text"
                  value={editedText}
                  onChange={(e) => setEditedText(e.target.value)}
                  onBlur={() => setEditingId(null)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      setTasks((prev) =>
                        prev.map((item) =>
                          item.id === t.id
                            ? { ...item, text: editedText }
                            : item
                        )
                      );
                      setEditingId(null);
                    }
                  }}
                  autoFocus
                />
              ) : (
                <span
                  onDoubleClick={() => {
                    setEditingId(t.id);
                    setEditedText(t.text);
                  }}
                  style={{
                    textDecoration: t.completed ? "line-through" : "none",
                    color: t.completed ? "gray" : "black",
                  }}
                >
                  {t.text}
                </span>
              )}

              <button onClick={() => deleteTask(t.id)}>🗑</button>
            </li>
          ))}
        </ul>

        <div className="filter-buttons">
          <button
            className="filter-btn active"
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button className="filter-btn" onClick={() => setFilter("completed")}>
            Completed
          </button>
          <button className="filter-btn" onClick={() => setFilter("pending")}>
            Pending
          </button>
          <div className="clear-button">
            <button onClick={() => setTasks(tasks.filter((t) => !t.completed))}>
              🧹 Clear Completed
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
