

function Galeria() {
  const fotos = [
    {
      nombre: "Elegancia casual",
      imagen: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=85",
    },
    {
      nombre: "Estilo urbano",
      imagen: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85",
    },
    {
      nombre: "Detalles femeninos",
      imagen: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=700&q=85",
    },
    {
      nombre: "Nueva colección",
      imagen: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=700&q=85",
    },
    {
      nombre: "Look sofisticado",
      imagen: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=700&q=85",
    },
    {
      nombre: "Estilo diario",
      imagen: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=700&q=85",
    },
  ];

  return (
    <section id="galeria" className="seccion galeria">
      <span className="etiqueta">INSPIRACIÓN</span>
      <h2>Nuestra galería</h2>

      <div className="galeria-grid">
        {fotos.map((foto, index) => (
          <article className="galeria-card" key={index}>
            <img src={foto.imagen} alt={foto.nombre} />

            <div className="galeria-nombre">
              {foto.nombre}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Galeria;
