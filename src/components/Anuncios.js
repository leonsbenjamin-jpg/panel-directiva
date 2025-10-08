import React, { useState } from "react";

function Anuncios() {
  const [anuncios, setAnuncios] = useState([]);
  const [texto, setTexto] = useState("");

  const agregarAnuncio = (e) => {
    e.preventDefault();
    setAnuncios([...anuncios, texto]);
    setTexto("");
  };

  return (
    <section className="seccion">
      <h2>Anuncios</h2>
      <form onSubmit={agregarAnuncio}>
        <input
          type="text"
          placeholder="Nuevo anuncio"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          required
        />
        <button type="submit">Publicar</button>
      </form>
      <ul>
        {anuncios.map((a, i) => (
          <li key={i}>{a}</li>
        ))}
      </ul>
    </section>
  );
}

export default Anuncios;
