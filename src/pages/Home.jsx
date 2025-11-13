import React, { useState, useEffect } from "react";
import { useTasks } from "../context/TasksContext";
import TaskList from "../components/TaskList";

export default function Home() {
  const { tasks, toggleTask, deleteTask } = useTasks();
  const [filter, setFilter] = useState("all");
  const [filtered, setFiltered] = useState(tasks);

  useEffect(() => {
    if (filter === "completed") setFiltered(tasks.filter(t => t.completed));
    else if (filter === "pending") setFiltered(tasks.filter(t => !t.completed));
    else setFiltered(tasks);
  }, [filter, tasks]);

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <h2 className="font-bold">Mis Tareas</h2>
        <select onChange={e => setFilter(e.target.value)} value={filter}>
          <option value="all">Todas</option>
          <option value="completed">Completadas</option>
          <option value="pending">Pendientes</option>
        </select>
      </div>
      <TaskList tasks={filtered} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  );
}
