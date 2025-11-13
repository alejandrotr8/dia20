import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="bg-white shadow p-2">
      <div className="flex justify-between items-center max-w-xl mx-auto">
        <h1 className="text-lg font-bold text-blue-600">Gestor de Tareas</h1>
        <nav className="flex gap-2">
          <Link to="/" className="text-gray-700">Inicio</Link>
          <Link to="/new-task" className="text-gray-700">Nueva</Link>
        </nav>
      </div>
    </header>
  );
}
