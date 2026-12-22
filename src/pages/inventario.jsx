import { useState } from "react";
import ListadoProductos from "../components/ListadoProductos";
import TarjetaIndicador from "../components/TarjetaIndicador";

const Inventario = () => {

  const [productos, setProductos] = useState([
    {
      id: 1,
      nombre: "Cerveza Lager 1L",
      categoria: "Cervezas",
      unidadesPorFardo: 6,
      precioCostoFardo: 10800,
      precioVentaUnidad: 2500,
      precioVentaFardo: 14000,
      stockActual: 24,
      stockMinimo: 12,
    },
    {
      id: 2,
      nombre: "Gaseosa Cola 2,25L",
      categoria: "Gaseosas",
      unidadesPorFardo: 6,
      precioCostoFardo: 12600,
      precioVentaUnidad: 3200,
      precioVentaFardo: 18000,
      stockActual: 6,
      stockMinimo: 15,
    },
    {
      id: 3,
      nombre: "Fernet 750 ml",
      categoria: "Aperitivos",
      unidadesPorFardo: 6,
      precioCostoFardo: 51000,
      precioVentaUnidad: 12000,
      precioVentaFardo: 68000,
      stockActual: 35,
      stockMinimo: 10,
    },
    {
      id: 4,
      nombre: "Agua Mineral 500 ml",
      categoria: "Aguas",
      unidadesPorFardo: 12,
      precioCostoFardo: 6000,
      precioVentaUnidad: 850,
      precioVentaFardo: 9600,
      stockActual: 0,
      stockMinimo: 20,
    },
  ])

  const agregarProducto = (nuevoProducto) =>{
    const id = crypto.randomUUID()
    const productoCompleto = ({...nuevoProducto, id})
    setProductos([...productos, productoCompleto])
  }

  const actualizarProducto = (id, datosActualizados) =>{
    const productosActualizados = productos.map((producto) =>{
      return producto.id === id ? {...producto, ...datosActualizados} : producto
    })
    setProductos(productosActualizados)
  }

  const sinStock = productos.filter(
    (producto) => producto.stockActual === 0,
  ).length;

  const stockBajo = productos.filter((producto) => producto.stockActual < producto.stockMinimo && producto.stockActual > 0).length

  const indicadores = [
    {
      id: 1,
      titulo: "Productos registrados",
      valor: productos.length,
      icono: "bi bi-box-seam",
      descripcion: "En el inventario",
      color: "azul",
    },
    {
      id: 2,
      titulo: "Con stock bajo",
      valor: stockBajo,
      icono: "bi bi-exclamation-triangle",
      descripcion: "Productos a reponer",
      color: "amarillo",
    },
    {
      id: 3,
      titulo: "Sin stock",
      valor: sinStock,
      icono: "bi bi-x-circle",
      descripcion: "Productos agotados",
      color: "rojo",
    },
  ];

  return (
    <>
      <div className="row g-4">
        {indicadores.map((indicador) => (
          <div className="col-12 col-md-6 col-xl-4" key={indicador.id}>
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
      <div className="mt-4">
        <ListadoProductos productos={productos} onAgregarProducto={agregarProducto} onActualizarProducto={actualizarProducto}/>
      </div>
    </>
  );
};

export default Inventario;
