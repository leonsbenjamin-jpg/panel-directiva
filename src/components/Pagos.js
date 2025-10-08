import React, { useState } from "react";

const pagosData = [
  { residente: "Nuno Mendez", depto: "101", monto: "$50.000", estado: "Pagado" },
  { residente: "Robert Lewandowski", depto: "102", monto: "$50.000", estado: "Pendiente" },
];

function Pagos() {
  const [pagos] = useState(pagosData);

  return (
    <section className="seccion">
      <h2>Pagos y Multas</h2>
      <table>
        <thead>
          <tr>
            <th>Residente</th>
            <th>Depto</th>
            <th>Monto</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {pagos.map((p, i) => (
            <tr key={i}>
              <td>{p.residente}</td>
              <td>{p.depto}</td>
              <td>{p.monto}</td>
              <td>{p.estado}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default Pagos;
