import React, { useState } from "react";

const areasData = [
  { nombre: "Quincho", estado: "Disponible" },
  { nombre: "MultiCancha", estado: "Ocupada" },
  { nombre: "Sala de eventos", estado: "Disponible" },
  { nombre: "Piscina", estado: "Disponible" },
  { nombre: "Campo de golf", estado: "Ocupado" },
  { nombre: "Plaza", estado: "disponible" },
];

function Areas() {
  const [areas] = useState(areasData);

  return (
    <section className="seccion">
      <h2>Áreas Comunes</h2>
      <ul>
        {areas.map((a, i) => (
          <li key={i}>
            {a.nombre} - <em>{a.estado}</em>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Areas;
