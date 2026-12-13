
import { useState } from "react";

function Header() {
  const [menuAdministracion, setMenuAdministracion] = useState(false);

  return (
    <header className="header">

      <div className="header-top">

        {/* LOGO DEL LADO IZQUIERDO */}
        <a href="#inicio" className="header-logo-imagen">
  <img src="/imagenes/logo-lune.png" alt="Logo LUNÉ BOUTIQUE" />
</a>

        {/* NOMBRE CENTRADO */}
        <div className="header-marca">
          <a href="#inicio" className="logo">
            LUNÉ <span>BOUTIQUE</span>
          </a>

          <p className="header-frase">
            Moda que refleja tu esencia
          </p>
        </div>

      </div>

      <nav className="nav" aria-label="Menú principal">
        <a href="#inicio">Inicio</a>
        <a href="#nosotros">Nosotras</a>
        <a href="#mision-vision">Misión y visión</a>
        <a href="#servicios-productos">Colección</a>
        <a href="#clientes">Clientes</a>
        <a href="#galeria">Galería</a>
        <a href="#testimonios">Testimonios</a>
        <a href="#contacto">Contacto</a>
        <a href="#redes-sociales">Redes</a>

        <div className="menu-administracion">
          <button
            type="button"
            onClick={() =>
              setMenuAdministracion(!menuAdministracion)
            }
            aria-expanded={menuAdministracion}
          >
            Administración {menuAdministracion ? "▲" : "▼"}
          </button>

          {menuAdministracion && (
            <div className="submenu-administracion">
              <a
                href="#fabricantes"
                onClick={() => setMenuAdministracion(false)}
              >
                Fabricantes
              </a>

              <a
                href="#articulos"
                onClick={() => setMenuAdministracion(false)}
              >
                Artículos
              </a>
            </div>
          )}
        </div>
      </nav>

    </header>
  );
}

export default Header;
