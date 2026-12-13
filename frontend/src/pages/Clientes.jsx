function Clientes() {
  const beneficios = [
    ["Atención", "Atención personalizada para nuestras clientas."],
    ["Calidad", "Selección de prendas pensando en calidad y comodidad."],
    ["Variedad", "Opciones de ropa para diferentes gustos y ocasiones."],
    ["Novedades", "Actualización constante de nuestras colecciones."],
  ];

  return (
    <section id="clientes" className="seccion clientes">
      <span className="etiqueta">NUESTRA COMUNIDAD</span>
      <h2>En LUNÉ, tú eres lo más importante</h2>

      <p className="clientes-intro">
        Queremos crear una experiencia de compra agradable,
        cercana y llena de estilo.
      </p>

      <div className="tabla-contenedor">
        <table className="tabla-clientes">
          <thead>
            <tr>
              <th>Beneficio</th>
              <th>Descripción</th>
            </tr>
          </thead>

          <tbody>
            {beneficios.map((beneficio, index) => (
              <tr key={index}>
                <td>{beneficio[0]}</td>
                <td>{beneficio[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Clientes;
