
function Testimonios() {
  const opiniones = [
    {
      nombre: "Mariana",
      texto: "Me encantó la atención y las prendas son preciosas.",
    },
    {
      nombre: "Fernanda",
      texto: "Encontré ropa muy bonita y perfecta para mi estilo.",
    },
    {
      nombre: "Valeria",
      texto: "La colección es hermosa, definitivamente volvería.",
    },
  ];

  return (
    <section id="testimonios" className="seccion testimonios">
      <span className="etiqueta">EXPERIENCIAS</span>
      <h2>Lo que nuestras clientas dicen</h2>

      <div className="testimonios-grid">
        {opiniones.map((opinion, index) => (
          <article className="testimonio-card" key={index}>
            <div className="estrellas">★★★★★</div>
            <p>"{opinion.texto}"</p>
            <h3>{opinion.nombre}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Testimonios;
