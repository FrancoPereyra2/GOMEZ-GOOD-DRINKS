import { Link } from "react-router-dom";
import "../styles/productos-stock-bajo.css";

const ProductosStockBajo = () => {
  const productos = [
    {
      id: 1,
      nombre: "Cerveza Lager 1L",
      stockActual: 4,
      stockMinimo: 12,
    },
    {
      id: 2,
      nombre: "Gaseosa Cola 2,25L",
      stockActual: 6,
      stockMinimo: 15,
    },
    {
      id: 3,
      nombre: "Agua Mineral 500 ml",
      stockActual: 8,
      stockMinimo: 20,
    },
    {
      id: 4,
      nombre: "Energizante 473 ml",
      stockActual: 5,
      stockMinimo: 12,
    },
    {
      id: 5,
      nombre: "Fernet 750 ml",
      stockActual: 35,
      stockMinimo: 10,
    },
    {
      id: 6,
      nombre: "Vino Malbec 750 ml",
      stockActual: 24,
      stockMinimo: 8,
    },
  ];

  const productosStockBajo = productos.filter(
    (producto) => producto.stockActual < producto.stockMinimo,
  );
  console.log(productosStockBajo);

  return (
    <section className="productos-stock-bajo">
      <div className="stock-encabezado">
        <h2>
          <i className="bi bi-exclamation-triangle" />
          Productos con stock bajo
        </h2>
        <Link to="/inventario" className="stock-enlace">
          Ver Todos
        </Link>
      </div>
      <div className="stock-tabla-contenedor">
        <table className="stock-tabla">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Stock actual</th>
              <th>Stock mínimo</th>
            </tr>
          </thead>

          <tbody>
            {productosStockBajo.map((producto) =>(
              <tr key={producto.id}>
                <td>
                  {producto.nombre}
                </td>
                <td className="stock-actual">
                  {producto.stockActual}
                </td>
                <td className="stock-minimo">
                  {producto.stockMinimo}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ProductosStockBajo;
