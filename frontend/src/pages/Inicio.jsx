
function Inicio() {
  return (
    <section id="inicio" className="inicio">
      <div className="inicio-contenido">
        <span className="inicio-etiqueta">
          NUEVA TEMPORADA
        </span>

        <h1>
          Viste como te sientes,
          <span> luce como eres.</span>
        </h1>

        <p>
          Descubre prendas que combinan elegancia, comodidad
          y personalidad. Encuentra tu estilo y hazlo único.
        </p>

        <a href="#servicios-productos" className="btn-principal">
          DESCUBRIR COLECCIÓN
        </a>
      </div>

      <div className="inicio-imagen">
        <img
          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85"
          alt="Moda femenina"
        />
      </div>
    </section>
  );
}

export default Inicio;
