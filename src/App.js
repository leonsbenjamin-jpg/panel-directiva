import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Residentes from "./components/Residentes";
import Multas from "./components/Multas";
import Areas from "./components/Areas";
import Morosos from "./components/Morosos";
import Anuncios from "./components/Anuncios";
import Pagos from "./components/Pagos";

function App() {
  const [seccion, setSeccion] = useState("residentes");

  return (
    <div className="App" style={{ display: "flex" }}>
      <Sidebar cambiarSeccion={setSeccion} />
      <div className="main-content">
        <Header />
        <div className="content">
          {seccion === "residentes" && <Residentes />}
          {seccion === "multas" && <Multas />}
          {seccion === "areas" && <Areas />}
          {seccion === "morosos" && <Morosos />}
          {seccion === "anuncios" && <Anuncios />}
          {seccion === "pagos" && <Pagos />}
        </div>
      </div>
    </div>
  );
}

export default App;
