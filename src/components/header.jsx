import { useLocation } from "react-router-dom";
import '../styles/header.css'
import rutas from "../Routes/rutas";

const Header = () => {

    const ubicacion = useLocation()

    const rutaActual = rutas.find(ruta => ubicacion.pathname === ruta.path)

    return rutaActual ? (
        <header className="header-principal">
            <h1>{rutaActual.titulo}</h1>
        </header>
    ):
    null
}

export default Header