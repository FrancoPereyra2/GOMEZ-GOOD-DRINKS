import ProductosStockBajo from "../components/ProductosStockBajo";
import TarjetaIndicador from "../components/TarjetaIndicador";
import UltimosMovimientos from "../components/UltimosMovimientos";

const Inicio = () => {
  const indicadores = [
    {
      id: 1,
      titulo: "Ventas del día",
      valor: "$324.500",
      icono: "bi bi-cart3",
      descripcion: "28 ventas realizadas",
      color: "verde",
    },
    {
      id: 2,
      titulo: "Productos registrados",
      valor: "1.248",
      icono: "bi bi-box-seam",
      descripcion: "En el inventario",
      color: "azul",
    },
    {
      id: 3,
      titulo: "Stock bajo",
      valor: "18",
      icono: "bi bi-exclamation-triangle",
      descripcion: "Productos a reponer",
      color: "amarillo",
    },
    {
      id: 4,
      titulo: "Ganancia bruta del mes",
      valor: "$1.250.000",
      icono: "bi bi-graph-up-arrow",
      descripcion: "Acumulada durante el mes",
      color: "violeta",
    },
  ];
  return (
    <>
      <div className="row g-4">
        {indicadores.map((indicador) => (
          <div className="col-12 col-md-6 col-xl-3" key={indicador.id}>
            <TarjetaIndicador
              titulo={indicador.titulo}
              valor={indicador.valor}
              icono={indicador.icono}
              descripcion={indicador.descripcion}
              color={indicador.color}
            />
          </div>
        ))}
      </div>
      <div className="row g-4 mt-0">
        <div className="col-12 col-xl-6">
          <UltimosMovimientos />
        </div>
        <div className="col-12 col-xl-6">
          <ProductosStockBajo />
        </div>
      </div>
    </>
  );
};

export default Inicio;