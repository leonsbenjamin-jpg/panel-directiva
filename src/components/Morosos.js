import React, { useState } from "react";

const residentesData = [
  { nombre: "Nuno Mendez", depto: "101", estado: "al día" },
  { nombre: "Raúl Zavala", depto: "777", estado: "al día" },
  { nombre: "Héctor Segura", depto: "666", estado: "moroso" },
  { nombre: "David/Analf", depto: "001", estado: "moroso" },
  { nombre: "Pedro Segura", depto: "999", estado: "moroso" },
  { nombre: "Robert Lewandowski", depto: "102", estado: "moroso" },
  { nombre: "Marc-André ter Stegen", depto: "201", estado: "al día" },
  { nombre: "Pedri", depto: "202", estado: "moroso" },
];

function Morosos() {
  const [residentes] = useState(residentesData);

  const morosos = residentes.filter((r) => r.estado === "moroso");

  return (
    <section className="seccion">
      <h2>Morosos</h2>
      <ul>
        {morosos.map((m, i) => (
          <li key={i}>
            {m.nombre} (Depto {m.depto})
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Morosos;
