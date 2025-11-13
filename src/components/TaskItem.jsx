import React from "react";
import { Link } from "react-router-dom";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className="bg-white p-2 rounded shadow flex justify-between items-center mb-2">
      <div>
        <Link to={`/task/${task.id}`} className="font-semibold text-blue-600">
          {task.title}
        </Link>
        <p className="text-gray-600 text-sm">{task.description}</p>
      </div>
      <div className="flex gap-1">
        <button
          onClick={() => onToggle(task.id)}
          className="px-2 py-1 border rounded text-sm"
        >
          {task.completed ? "✔" : "✗"}
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="px-2 py-1 border rounded text-sm bg-red-500 text-white"
        >
          🗑
        </button>
      </div>
    </li>
  );
}
