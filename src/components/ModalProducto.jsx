import { useState } from "react";
import "../styles/modal-producto.css";

const ModalProducto = ({
  onCerrar,
  categorias,
  onAgregarProducto,
  productoSeleccionado,
  onActualizarProducto
}) => {
  const esEdicion = productoSeleccionado !== null;

  const [formulario, setFormulario] = useState({
    nombre: esEdicion ? productoSeleccionado.nombre : "",
    categoria: esEdicion ? productoSeleccionado.categoria : "",
    unidadesPorFardo: esEdicion ? productoSeleccionado.unidadesPorFardo : "",
    precioCostoFardo: esEdicion ? productoSeleccionado.precioCostoFardo : "",
    precioVentaUnidad: esEdicion ? productoSeleccionado.precioVentaUnidad : "",
    precioVentaFardo: esEdicion ? productoSeleccionado.precioVentaFardo : "",
    stockInicialFardos: "",
    stockMinimo: esEdicion ? productoSeleccionado.stockMinimo : "",
  });

  const [nuevaCategoria, setNuevaCategoria] = useState(false);
  const [error, setError] = useState("");

  const manejarCambio = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setFormulario({
      ...formulario,
      [name]: value,
    });
  };

  const alternarCategoria = () => {
    setNuevaCategoria(!nuevaCategoria);

    setFormulario({
      ...formulario,
      categoria: "",
    });
  };

  const datosGananciaUnidadCompletos =
    formulario.precioVentaUnidad !== "" &&
    formulario.precioCostoFardo !== "" &&
    Number(formulario.unidadesPorFardo) > 0;
  const datosGananciaFardoCompletos =
    formulario.precioVentaFardo !== "" && formulario.precioCostoFardo !== "";

  const costoPorUnidad =
    Number(formulario.unidadesPorFardo) > 0
      ? Number(formulario.precioCostoFardo) /
        Number(formulario.unidadesPorFardo)
      : 0;

  const gananciaPorUnidad = datosGananciaUnidadCompletos
    ? Number(formulario.precioVentaUnidad) - costoPorUnidad
    : 0;

  const gananciaPorFardo = datosGananciaFardoCompletos
    ? Number(formulario.precioVentaFardo) - Number(formulario.precioCostoFardo)
    : 0;

  const stockInicialUnidades =
    Number(formulario.stockInicialFardos) * Number(formulario.unidadesPorFardo);

  const formatearMoneda = (valor) => {
    return valor.toLocaleString("es-AR", {
      style: "currency",
      currency: "ARS",
    });
  };

  const manejarEnvio = (e) => {
    e.preventDefault();
    const nombreLimpio = formulario.nombre.trim();
    const categoriaLimpia = formulario.categoria.trim();
    const datosInvalidos = nombreLimpio === "" || categoriaLimpia === "";
    setError(
      datosInvalidos ? "Ingresá un nombre y una categoría válidos." : "",
    );
    if (datosInvalidos) return;
    const datosProducto = {
      nombre: nombreLimpio,
      categoria: categoriaLimpia,
      unidadesPorFardo: Number(formulario.unidadesPorFardo),
      precioCostoFardo: Number(formulario.precioCostoFardo),
      precioVentaUnidad: Number(formulario.precioVentaUnidad),
      precioVentaFardo: Number(formulario.precioVentaFardo),
      stockMinimo: Number(formulario.stockMinimo),
    };
    esEdicion ? onActualizarProducto(productoSeleccionado.id, datosProducto) : onAgregarProducto({...datosProducto, stockActual: stockInicialUnidades})
    onCerrar();
  };

  return (
    <div className="modal-producto-overlay">
      <section className="modal-producto">
        <header className="modal-producto-header">
          <div className="modal-producto-icono">
            <i className="bi bi-box-seam" />
          </div>

          <div className="modal-producto-titulo">
            <h2>{esEdicion ? "Editar producto" : "Nuevo producto"}</h2>
            <p>
              {esEdicion
                ? "Actualizá los datos del producto"
                : "Ampliá tu inventario de bebidas"}
            </p>
          </div>

          <button
            onClick={onCerrar}
            type="button"
            className="modal-producto-cerrar"
            aria-label="Cerrar modal"
          >
            <i className="bi bi-x-lg" />
          </button>
        </header>

        <form className="modal-producto-formulario" onSubmit={manejarEnvio}>
          <div className="modal-producto-body">
            {/* Información del producto */}
            <div className="modal-producto-seccion">
              <h3>
                <i className="bi bi-clipboard-list" />
                Información del producto
              </h3>

              <div className="modal-producto-campo">
                <label htmlFor="nombreProducto">Nombre del producto</label>

                <input
                  id="nombreProducto"
                  type="text"
                  placeholder="Ej.: Coca-Cola 1,5 L"
                  value={formulario.nombre}
                  onChange={manejarCambio}
                  name="nombre"
                  required
                />
              </div>

              <div className="modal-producto-campo">
                <label htmlFor="categoriaProducto">Categoría</label>

                {nuevaCategoria ? (
                  <input
                    type="text"
                    id="categoriaProducto"
                    placeholder="Ingresá la nueva categoría"
                    value={formulario.categoria}
                    onChange={manejarCambio}
                    name="categoria"
                    required
                  />
                ) : (
                  <select
                    id="categoriaProducto"
                    value={formulario.categoria}
                    onChange={manejarCambio}
                    name="categoria"
                    required
                  >
                    <option value="">Seleccionar categoría</option>

                    {categorias.map((categoria) => (
                      <option key={categoria} value={categoria}>
                        {categoria}
                      </option>
                    ))}
                  </select>
                )}

                <button
                  type="button"
                  className="modal-producto-nueva-categoria"
                  onClick={alternarCategoria}
                >
                  <i
                    className={
                      nuevaCategoria ? "bi bi-arrow-left" : "bi bi-plus-lg"
                    }
                  />

                  {nuevaCategoria
                    ? "Seleccionar categoría existente"
                    : "Crear nueva categoría"}
                </button>
              </div>
            </div>

            {/* Presentación y costo */}
            <div className="modal-producto-seccion">
              <h3>
                <i className="bi bi-box-seam" />
                Presentación y costo
              </h3>

              <div className="modal-producto-grid">
                <div className="modal-producto-campo">
                  <label htmlFor="unidadesPorFardo">Unidades por fardo</label>

                  <div className="modal-producto-input-grupo">
                    <input
                      id="unidadesPorFardo"
                      type="number"
                      placeholder="0"
                      min="1"
                      step="1"
                      name="unidadesPorFardo"
                      value={formulario.unidadesPorFardo}
                      onChange={manejarCambio}
                      required
                    />
                    <span>un.</span>
                  </div>
                </div>

                <div className="modal-producto-campo">
                  <label htmlFor="precioCostoFardo">Costo por fardo</label>

                  <div className="modal-producto-input-grupo">
                    <span>$</span>
                    <input
                      id="precioCostoFardo"
                      type="number"
                      placeholder="0,00"
                      min="0.01"
                      step="0.01"
                      name="precioCostoFardo"
                      value={formulario.precioCostoFardo}
                      onChange={manejarCambio}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="modal-producto-resumen">
                <span>Costo por unidad</span>
                <strong>{formatearMoneda(costoPorUnidad)}</strong>
              </div>
            </div>

            {/* Precios de venta */}
            <div className="modal-producto-seccion">
              <h3>
                <i className="bi bi-wallet2" />
                Precios de venta
              </h3>

              <div className="modal-producto-grid">
                <div className="modal-producto-campo">
                  <label htmlFor="precioVentaUnidad">Venta por unidad</label>

                  <div className="modal-producto-input-grupo">
                    <span>$</span>
                    <input
                      id="precioVentaUnidad"
                      type="number"
                      placeholder="0,00"
                      min="0.01"
                      step="0.01"
                      name="precioVentaUnidad"
                      value={formulario.precioVentaUnidad}
                      onChange={manejarCambio}
                      required
                    />
                  </div>
                </div>

                <div className="modal-producto-campo">
                  <label htmlFor="precioVentaFardo">Venta por fardo</label>

                  <div className="modal-producto-input-grupo">
                    <span>$</span>
                    <input
                      id="precioVentaFardo"
                      type="number"
                      placeholder="0,00"
                      min="0.01"
                      step="0.01"
                      name="precioVentaFardo"
                      value={formulario.precioVentaFardo}
                      onChange={manejarCambio}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="modal-producto-ganancia">
                <div className="modal-ganancia-encabezado">
                  <div className="modal-ganancia-icono">
                    <i className="bi bi-graph-up-arrow" />
                  </div>

                  <div className="modal-ganancia-info">
                    <h4>Ganancia bruta estimada</h4>
                    <p>Calculada automáticamente</p>
                  </div>
                </div>

                <div className="modal-ganancia-valores">
                  <div className="modal-ganancia-valor">
                    <span>Por unidad</span>
                    <strong
                      className={
                        gananciaPorUnidad < 0 ? "ganancia-negativa" : ""
                      }
                    >
                      {formatearMoneda(gananciaPorUnidad)}
                    </strong>
                  </div>

                  <div className="modal-ganancia-valor">
                    <span>Por fardo</span>
                    <strong
                      className={
                        gananciaPorFardo < 0 ? "ganancia-negativa" : ""
                      }
                    >
                      {formatearMoneda(gananciaPorFardo)}
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Control de stock */}
            <div className="modal-producto-seccion">
              <h3>
                <i className="bi bi-boxes" />
                Control de stock
              </h3>

              <div className="modal-producto-grid">
                <div className="modal-producto-campo">
                  <label htmlFor="stockInicial">
                    {esEdicion ? "Stock actual" : "Stock inicial"}
                  </label>

                  <div className="modal-producto-input-grupo">
                    <input
                      id="stockInicial"
                      type="number"
                      placeholder="0"
                      min="0"
                      step="1"
                      name="stockInicialFardos"
                      value={
                        esEdicion
                          ? productoSeleccionado.stockActual
                          : formulario.stockInicialFardos
                      }
                      onChange={manejarCambio}
                      readOnly={esEdicion}
                      required={!esEdicion}
                    />
                    <span>{esEdicion ? "un." : "fardos"}</span>
                  </div>
                </div>

                <div className="modal-producto-campo">
                  <label htmlFor="stockMinimo">Stock mínimo</label>

                  <div className="modal-producto-input-grupo">
                    <input
                      id="stockMinimo"
                      type="number"
                      placeholder="0"
                      min="0"
                      step="1"
                      value={formulario.stockMinimo}
                      onChange={manejarCambio}
                      name="stockMinimo"
                      required
                    />
                    <span>un.</span>
                  </div>
                </div>
              </div>

              {!esEdicion && (
                <div className="modal-producto-resumen">
                  <span>Stock inicial equivalente</span>
                  <strong>{stockInicialUnidades} unidades</strong>
                </div>
              )}

              <div className="modal-producto-ayuda">
                <i className="bi bi-info-circle" />
                <p>
                  El stock mínimo permite identificar los productos que
                  necesitan reposición.
                </p>
              </div>
            </div>
          </div>

          {error && <div className="modal-producto-error">{error}</div>}

          {/* Pie del modal */}
          <footer className="modal-producto-footer">
            <button
              onClick={onCerrar}
              type="button"
              className="modal-producto-cancelar"
            >
              Cancelar
            </button>

            <button type="submit" className="modal-producto-guardar">
              <i className="bi bi-check-lg" />
              {esEdicion ? "Guardar cambios" : "Guardar producto"}
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
};

export default ModalProducto;
