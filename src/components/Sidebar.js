import React from "react";

function Sidebar({ cambiarSeccion }) {
  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-img">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="logo"
          />
        </div>
        <h2>Directiva</h2>
      </div>
      <nav>
        <ul>
          <li><button onClick={() => cambiarSeccion("residentes")}>Residentes</button></li>
          <li><button onClick={() => cambiarSeccion("multas")}>Multas</button></li>
          <li><button onClick={() => cambiarSeccion("areas")}>Áreas Comunes</button></li>
          <li><button onClick={() => cambiarSeccion("morosos")}>Morosos</button></li>
          <li><button onClick={() => cambiarSeccion("anuncios")}>Anuncios</button></li>
          <li><button onClick={() => cambiarSeccion("pagos")}>Pagos</button></li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
