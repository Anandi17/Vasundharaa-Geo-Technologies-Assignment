import { useState } from "react";
import useLocalStorage from "../../hooks/useLocalStorage";

export default function TodoApp() {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Low");
  const [filter, setFilter] = useState("all");

  const addTask = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setTasks([
      ...tasks,
      { id: Date.now(), text, completed: false, priority },
    ]);
    setText("");
  };

  const toggleTask = (id) =>
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));

  const deleteTask = (id) =>
    setTasks(tasks.filter(t => t.id !== id));

  const filteredTasks = tasks.filter(t => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-2">Todo App</h2>

      <form onSubmit={addTask} className="flex gap-2 mb-2">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          className="border p-1 flex-1"
          placeholder="Add task..."
        />
        <select value={priority} onChange={e => setPriority(e.target.value)}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <button className="bg-blue-500 text-white px-2">Add</button>
      </form>

      <div className="flex gap-2 mb-2">
        {["all", "active", "completed"].map(f => (
          <button key={f} onClick={() => setFilter(f)} className="px-2 border">
            {f}
          </button>
        ))}
      </div>

      {filteredTasks.map(task => (
        <div key={task.id} className="flex justify-between border-b py-1">
          <span
            onClick={() => toggleTask(task.id)}
            className={`cursor-pointer ${task.completed ? "line-through text-gray-400" : ""}`}
          >
            {task.text} ({task.priority})
          </span>
          <button onClick={() => deleteTask(task.id)} className="text-red-500">X</button>
        </div>
      ))}
    </div>
  );
}
