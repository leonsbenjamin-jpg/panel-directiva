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

function Residentes() {
  const [residentes] = useState(residentesData);

  return (
    <section className="seccion">
      <h2>Lista de Residentes</h2>
      <table>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Depto</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {residentes.map((r, i) => (
            <tr key={i}>
              <td>{r.nombre}</td>
              <td>{r.depto}</td>
              <td>{r.estado}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default Residentes;
