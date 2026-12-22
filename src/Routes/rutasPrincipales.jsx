import { Route, Routes } from "react-router-dom";
import rutas from "./rutas";
import Error404 from "../pages/error404";

const RutasPrincipales = () => {
  return (
    <Routes>
      {rutas.map((ruta) => {
        const Componente = ruta.componente;

        return (
            <Route key={ruta.path} path={ruta.path} element={<Componente />} />
        )
      })}
      <Route path="*" element={<Error404 />} />
    </Routes>
  );
};

export default RutasPrincipales;
