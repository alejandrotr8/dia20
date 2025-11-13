import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useTasks } from "../context/TasksContext";

export default function NewTask() {
  const { addTask } = useTasks();
  const titleRef = useRef();
  const descRef = useRef();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // 👇 Aseguramos que sean strings planos
    const title = String(titleRef.current.value).trim();
    const desc = String(descRef.current.value).trim();

    if (!title) return alert("El título es obligatorio");

    // 👇 Pasamos los valores como strings, no objetos
    addTask(title, desc);

    // limpiamos el formulario
    titleRef.current.value = "";
    descRef.current.value = "";

    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-3 rounded shadow">
      <h2 className="font-bold mb-2">Nueva Tarea</h2>
      <input
        ref={titleRef}
        placeholder="Título"
        className="w-full border p-1 mb-2"
      />
      <textarea
        ref={descRef}
        placeholder="Descripción"
        className="w-full border p-1 mb-2"
      />
      <button
        className="bg-blue-500 text-white p-1 rounded"
        type="submit"
      >
        Agregar
      </button>
    </form>
  );
}
