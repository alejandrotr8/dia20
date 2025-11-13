import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTasks } from "../context/TasksContext";

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks } = useTasks();
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return (
      <p>
        Tarea no encontrada{" "}
        <button
          onClick={() => navigate("/")}
          className="text-blue-600 underline"
        >
          Volver
        </button>
      </p>
    );
  }

  return (
    <div className="bg-white p-3 rounded shadow">
      <h2 className="font-bold mb-1">{task.title}</h2>
      <p>{task.description}</p>
      <p>
        Estado:{" "}
        <span className={task.completed ? "text-green-600" : "text-red-600"}>
          {task.completed ? "Completada" : "Pendiente"}
        </span>
      </p>
      <button
        className="mt-2 p-1 bg-blue-500 text-white rounded"
        onClick={() => navigate("/")}
      >
        Volver
      </button>
    </div>
  );
}
