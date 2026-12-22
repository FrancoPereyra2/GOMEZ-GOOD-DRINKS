import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Header from "./components/header.jsx";
import Sidebar from "./components/sidebar";
import { BrowserRouter } from "react-router-dom";
import RutasPrincipales from "./Routes/rutasPrincipales.jsx";


function App() {
  return (
    <BrowserRouter>
      <div className="d-flex min-vh-100">
        <Sidebar />

        <div className="flex-grow-1 d-flex flex-column">
          <Header />

          <main className="p-4 bg-body-tertiary flex-grow-1">
            <RutasPrincipales />
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
