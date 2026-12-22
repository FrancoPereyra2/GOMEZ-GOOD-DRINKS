import { NavLink } from "react-router-dom";
import "../styles/sidebar.css";
import rutas from "../Routes/rutas";

const Sidebar = () => {
  return (
    <aside className="barra-lateral">
      {/* LOGOTIPO */}
      <div className="barra-lateral-logo">
        <div className="logo-texto">
          <h2>GOMEZ</h2>
          <span>GOOD DRINKS</span>
        </div>
      </div>

      {/* MENU PRINCIPAL */}
      <nav className="barra-lateral-menu">
        {rutas.map((ruta) => (
          <NavLink
            key={ruta.path}
            to={ruta.path}
            className={({ isActive }) =>
              isActive ? "opcion-menu opcion-activa" : "opcion-menu"
            }
          >
            <i className={ruta.icono} />
            <span>{ruta.titulo}</span>
          </NavLink>
        ))}
      </nav>

      {/* USUARIO */}
      <div className="barra-lateral-usuario">
        <div className="usuario-avatar">
          <i className="bi bi-person-fill"></i>
        </div>

        <div className="usuario-informacion">
          <span className="usuario-nombre">Operador</span>
          <span className="usuario-rol">Usuario principal</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
