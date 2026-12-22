import { Link } from "react-router-dom";
import "../styles/error404.css";

const Error404 = () => {
  return (
    <section className="error404">
      <div className="error404-contenido">

        <div className="error404-ilustracion">
          <span className="error404-numero">404</span>
          <div className="error404-icono">
            <i className="bi bi-box-seam"></i>
          </div>
        </div>

        <span className="error404-etiqueta">
          ERROR DE NAVEGACIÓN
        </span>

        <h2>Esta página no está disponible</h2>

        <p>
          No pudimos encontrar la página que estás buscando.
          Es posible que haya sido eliminada o que la dirección
          sea incorrecta.
        </p>

        <Link to="/" className="error404-boton">
          <i className="bi bi-house-door"></i>
          Volver al inicio
          <i className="bi bi-arrow-right"></i>
        </Link>

        <div className="error404-marca">
          GOMEZ <span>GOOD DRINKS</span>
        </div>

      </div>
    </section>
  );
};

export default Error404;