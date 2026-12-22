import Caja from '../pages/caja'
import IngresoMercaderia from '../pages/ingreso-mercaderia'
import Inicio from '../pages/inicio'
import Inventario from '../pages/inventario'
import Movimientos from '../pages/movimientos'
import NuevaVenta from '../pages/nueva-venta'

const rutas = [
    {
        path: "/",
        titulo: "Inicio",
        icono: "bi bi-house-door",
        componente: Inicio
    },
    {
        path: "/nueva-venta",
        titulo: "Nueva Venta",
        icono: "bi bi-cart3",
        componente: NuevaVenta
    },
    {
        path: "/inventario",
        titulo: "Inventario",
        icono: "bi bi-box-seam",
        componente: Inventario
    },
    {
        path: "/ingreso-mercaderia",
        titulo: "Ingreso de Mercaderia",
        icono: "bi bi-box-arrow-in-down",
        componente: IngresoMercaderia
    },
    {
        path: "/movimientos",
        titulo: "Movimientos",
        icono: "bi bi-arrow-left-right",
        componente: Movimientos
    },
    {
        path: "/caja",
        titulo: "Caja",
        icono: "bi bi-wallet2",
        componente: Caja
    }
]


export default rutas