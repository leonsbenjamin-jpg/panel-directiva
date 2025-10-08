import React from "react";

function Header() {
  const cerrarSesion = () => alert("Sesión cerrada");

  return (
    <header className="header">
      <h1>Panel Directiva</h1>
      <div className="user-info">
        <span>Usuario: Directiva</span>
        <button onClick={cerrarSesion}>Salir</button>
      </div>
    </header>
  );
}

export default Header;
