
import Header from "./components/Header";
import Footer from "./components/Footer";

import Inicio from "./pages/Inicio";
import SobreNosotros from "./pages/SobreNosotros";
import Mision from "./pages/Mision";
import Servicios from "./pages/Servicios";
import Clientes from "./pages/Clientes";
import Galeria from "./pages/Galeria";
import Testimonios from "./pages/Testimonios";
import Contacto from "./pages/Contacto";
import RedesSociales from "./pages/RedesSociales";
import Fabricantes from "./pages/Fabricantes";
import Articulos from "./pages/Articulos";
import AvisoPrivacidad from "./pages/AvisoPrivacidad";

import "./App.css";

function App() {
  return (
    <>
      <Header />

      <main>
        <Inicio />
        <SobreNosotros />
        <Mision />
        <Servicios />
        <Clientes />
        <Galeria />
        <Testimonios />
        <Contacto />
        <RedesSociales />
        <Fabricantes />
        <Articulos />
        <AvisoPrivacidad />
      </main>

      <Footer />
    </>
  );
}

export default App;
