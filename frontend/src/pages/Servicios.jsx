function Servicios() {
  const servicios = [
    {
      icono: "♡",
      titulo: "Moda femenina",
      texto: "Prendas seleccionadas para diferentes estilos y ocasiones.",
    },
    {
      icono: "✧",
      titulo: "Nuevas colecciones",
      texto: "Descubre novedades y tendencias en cada temporada.",
    },
    {
      icono: "◇",
      titulo: "Atención personalizada",
      texto: "Te ayudamos a encontrar prendas que se adapten a tus gustos.",
    },
    {
      icono: "☆",
      titulo: "Estilo y comodidad",
      texto: "Opciones para sentirte cómoda y expresar tu personalidad.",
    },
  ];

  return (
    <section id="servicios-productos" className="seccion servicios">
      <span className="etiqueta">LO QUE OFRECEMOS</span>
      <h2>Descubre nuestra boutique</h2>

      <div className="servicios-grid">
        {servicios.map((servicio, index) => (
          <article className="servicio-card" key={index}>
            <span className="servicio-icono">{servicio.icono}</span>
            <h3>{servicio.titulo}</h3>
            <p>{servicio.texto}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Servicios;
