import "../styles/tarjeta-indicador.css";

const TarjetaIndicador = ({ titulo, valor, icono, descripcion, color }) => {
  return (
    <article className="tarjeta-indicador">
      <div className="indicador-superior">
        <div className={`indicador-icono indicador-${color}`}>
          <i className={icono}></i>
        </div>

      </div>

      <div className="indicador-informacion">
        <h3>{titulo}</h3>
        <span className="indicador-valor">{valor}</span>
      </div>

      <div className="indicador-pie">{descripcion}</div>
    </article>
  );
};

export default TarjetaIndicador;
