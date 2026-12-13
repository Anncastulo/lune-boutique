
import { useState } from "react";

function Contacto() {
  const [formulario, setFormulario] = useState({
    nombre: "",
    correo: "",
    mensaje: "",
  });

  const [enviado, setEnviado] = useState(false);

  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();

    if (
      formulario.nombre.trim() &&
      formulario.correo.trim() &&
      formulario.mensaje.trim()
    ) {
      const respuesta = await fetch("https://formspree.io/f/maejnvkj", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formulario),
      });

      if (respuesta.ok) {
        setEnviado(true);
        setFormulario({
          nombre: "",
          correo: "",
          mensaje: "",
        });
      }
    }
  };

  return (
    <section id="contacto" className="seccion contacto">
      <span className="etiqueta">ESTAMOS PARA TI</span>
      <h2>Contáctanos</h2>

      <p>
        ¿Tienes dudas o quieres conocer más de nuestras prendas?
        Escríbenos.
      </p>

      <form className="formulario-contacto" onSubmit={manejarEnvio}>
        <input
          type="text"
          name="nombre"
          placeholder="Tu nombre"
          value={formulario.nombre}
          onChange={manejarCambio}
          required
        />

        <input
          type="email"
          name="correo"
          placeholder="Tu correo electrónico"
          value={formulario.correo}
          onChange={manejarCambio}
          required
        />

        <textarea
          name="mensaje"
          placeholder="Escribe tu mensaje..."
          value={formulario.mensaje}
          onChange={manejarCambio}
          required
        />

        <button type="submit" className="btn-principal">
          ENVIAR MENSAJE
        </button>

        {enviado && (
          <p className="mensaje-exito">
            ¡Gracias por escribir a LUNÉ BOUTIQUE!
          </p>
        )}
      </form>
    </section>
  );
}

export default Contacto;