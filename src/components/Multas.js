import React, { useState } from "react";

function Multas() {
  const [multas, setMultas] = useState([]);
  const [residente, setResidente] = useState("");
  const [detalle, setDetalle] = useState("");

  const agregarMulta = (e) => {
    e.preventDefault();
    setMultas([...multas, { residente, detalle }]);
    setResidente("");
    setDetalle("");
  };

  return (
    <section className="seccion">
      <h2>Gestión de Multas</h2>
      <form onSubmit={agregarMulta}>
        <input
          type="text"
          placeholder="Residente"
          value={residente}
          onChange={(e) => setResidente(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Detalle"
          value={detalle}
          onChange={(e) => setDetalle(e.target.value)}
          required
        />
        <button type="submit">Agregar Multa</button>
      </form>
      <ul>
        {multas.map((m, i) => (
          <li key={i}>
            <strong>{m.residente}</strong>: {m.detalle}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Multas;
