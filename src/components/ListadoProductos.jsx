import { useState } from "react";
import "../styles/listado-productos.css";
import ModalProducto from "./ModalProducto";

const ListadoProductos = ({ productos, onAgregarProducto, onActualizarProducto }) => {
  const [busqueda, setBusqueda] = useState("");
  const [estadoSeleccionado, setEstadoSeleccionado] = useState("");
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("")
  const [modalAbierto, setModalAbierto] = useState(false)
  const [productoSeleccionado, setProductoSeleccionado] = useState(null)

  const cerrarModal = () =>{
    setModalAbierto(false) 
    setProductoSeleccionado(null)
  }

  const categorias = productos.map((producto) => (
    producto.categoria
  ))

  const categoriasUnicas = new Set(categorias)
  const listaCategorias = [...categoriasUnicas]

  const obtenerEstadoStock = (producto) =>
    producto.stockActual === 0
      ? "Sin stock"
      : producto.stockActual < producto.stockMinimo
        ? "Stock bajo"
        : "Disponible";

  const productosFiltrados = productos.filter(
    (producto) =>{
        const coincideEstado = estadoSeleccionado === "" || obtenerEstadoStock(producto) === estadoSeleccionado
        const coincideBusqueda = producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
        const coincideCategoria = categoriaSeleccionada === "" || categoriaSeleccionada === producto.categoria

        return coincideEstado && coincideBusqueda && coincideCategoria
    });

  const editarProducto = (producto) =>{
    setProductoSeleccionado(producto)
    setModalAbierto(true)
  }


  return (
    <section className="listado-productos">
      <div className="listado-encabezado">
        <h2>
          <i className="bi bi-list-ul" />
          Listado de productos
        </h2>

        <button type="button" onClick={() => setModalAbierto(true)} className="btn-nuevo-producto">
          <i className="bi bi-plus-lg" />
          Nuevo producto
        </button>
      </div>
      <div className="listado-filtros">
        <div className="listado-buscador">
          <i className="bi bi-search" />
          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            type="search"
            placeholder="Buscar por nombre..."
            aria-label="Buscar productos"
          />
        </div>

        <select value={categoriaSeleccionada} onChange={(e) => setCategoriaSeleccionada(e.target.value)} className="listado-select" aria-label="Categoría" >
          <option value="">Todas las categorías</option>
          {listaCategorias.map((categoria) => (
            <option key={categoria} value={categoria}>{categoria}</option>
          ))}
        </select>

        <select
          className="listado-select"
          aria-label="Estado de stock"
          value={estadoSeleccionado}
          onChange={(e) => setEstadoSeleccionado(e.target.value)}
        >
          <option value="">Todos los estados</option>
          <option value="Disponible">Disponible</option>
          <option value="Stock bajo">Stock bajo</option>
          <option value="Sin stock">Sin stock</option>
        </select>
      </div>
      <div className="listado-tabla-contenedor">
        <table className="listado-tabla">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Stock</th>
              <th>Costo Fardo</th>
              <th>Venta Un.</th>
              <th>Venta fardo</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {productosFiltrados.length === 0 ? (
              <tr>
                <td colSpan={8} className="listado-sin-resultados">
                  <div className="sin-resultados-contenido">
                    <i className="bi bi-search" />
                    <h3>No se encontraron productos</h3>
                    <p>Probá con otro nombre.</p>
                  </div>
                </td>
              </tr>
            ) : (
              productosFiltrados.map((producto) => {
                const estado = obtenerEstadoStock(producto)
                const fardosCompletos = Math.floor(producto.stockActual / producto.unidadesPorFardo)
                const unidadesSueltas =  producto.stockActual % producto.unidadesPorFardo
                const textoFardos = fardosCompletos === 0 ? "" : fardosCompletos === 1 ? `${fardosCompletos} fardo` : `${fardosCompletos} fardos`
                const textoUnidades = unidadesSueltas === 0 ? "" : fardosCompletos > 0 ? `+ ${unidadesSueltas} un.` : `${unidadesSueltas} un.`
                const textoStock = producto.stockActual === 0 ? "0 unidades" : `${textoFardos} ${textoUnidades}`

                const claseEstado =
                  estado === "Sin stock"
                    ? "estado-sin-stock"
                    : estado === "Stock bajo"
                      ? "estado-stock-bajo"
                      : "estado-disponible";
                return (
                  <tr key={producto.id}>
                    <td className="listado-nombre">{producto.nombre}</td>
                    <td>{producto.categoria}</td>
                    <td><span className="stock-presentacion">{textoStock}</span>
                    <span className="stock-total">{producto.stockActual} unidades totales</span></td>
                    <td>${producto.precioCostoFardo.toLocaleString("es-AR")}</td>
                    <td>${producto.precioVentaUnidad.toLocaleString("es-AR")}</td>
                    <td>${producto.precioVentaFardo.toLocaleString("es-AR")}</td>
                    <td>
                      <span className={`estado-stock ${claseEstado}`}>
                        {estado}
                      </span>
                    </td>
                    <td>
                      <div className="listado-acciones">
                        <button
                          type="button"
                          className="accion-editar"
                          title="Editar producto"
                          aria-label="Editar producto"
                          onClick={() => editarProducto(producto)}
                        >
                          <i className="bi bi-pencil-square" />
                        </button>

                        <button
                          type="button"
                          className="accion-eliminar"
                          title="Eliminar producto"
                          aria-label="Eliminar producto"
                        >
                          <i className="bi bi-trash" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="listado-pie">
        {productosFiltrados.length} de {productos.length} productos registrados
      </div>

      {modalAbierto && <ModalProducto onCerrar={cerrarModal} categorias={listaCategorias} onAgregarProducto={onAgregarProducto} productoSeleccionado={productoSeleccionado} onActualizarProducto={onActualizarProducto} />}

    </section>
  );
};

export default ListadoProductos;
