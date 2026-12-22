import "../styles/ultimos-movimientos.css";
import { Link } from "react-router-dom";

const UltimosMovimientos = () => {
  const movimientos = [
    {
      id: 1,
      tipo: "venta",
      titulo: "Venta #1058",
      fecha: "Hoy, 14:27",
      valor: "+$18.500",
    },
    {
      id: 2,
      tipo: "ingreso",
      titulo: "Ingreso de mercadería",
      fecha: "Hoy, 11:03",
      valor: "+120 un.",
    },
    {
      id: 3,
      tipo: "venta",
      titulo: "Venta #1057",
      fecha: "Hoy, 10:41",
      valor: "+$37.200",
    },
    {
      id: 4,
      tipo: "ajuste",
      titulo: "Ajuste de inventario",
      fecha: "Ayer, 18:20",
      valor: "-3 un.",
    },
    {
      id: 5,
      tipo: "venta",
      titulo: "Venta #1056",
      fecha: "Ayer, 17:52",
      valor: "+$24.000",
    },
  ];

  const tiposMovimientos = {
    venta: {
      icono: "bi bi-cart3",
      color: "verde",
    },
    ingreso: {
      icono: "bi bi-box-seam",
      color: "azul",
    },
    ajuste: {
      icono: "bi bi-clipboard-check",
      color: "amarillo",
    },
  };
  return (
    <section className="ultimos-movimientos">
      <div className="movimientos-encabezado">
        <h2>
          <i className="bi bi-arrow-left-right" />
          Últimos movimientos
        </h2>
        <Link to="/movimientos" className="movimientos-enlace">
          Ver Todos
        </Link>
      </div>
      <div className="movimientos-lista">
        {movimientos.map((movimiento) => {
          const configuracion = tiposMovimientos[movimiento.tipo];
          const esNegativo = movimiento.valor.startsWith("-")
          return(
            <div className="movimiento-item" key={movimiento.id}>
                <div className={`movimiento-icono movimiento-${configuracion.color}`}>
                    <i className={configuracion.icono} />
                </div>
                <div className="movimiento-informacion">
                    <h3>{movimiento.titulo}</h3>
                    <span>{movimiento.fecha}</span>
                </div>
                <span className={`clase-principal ${esNegativo ? "valor-negativo" : "valor-positivo"}`}>{movimiento.valor}</span>
            </div>
          )
        })}
      </div>
    </section>
  );
};

export default UltimosMovimientos;
