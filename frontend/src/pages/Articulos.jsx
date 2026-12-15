
import { useEffect, useState } from "react";

function Articulos() {
  const API = "https://lune-boutique-backend.onrender.com/articulos";

  const [articulos, setArticulos] = useState([]);
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [categoria, setCategoria] = useState("Blusas");
  const [talla, setTalla] = useState("M");

  const [idEditar, setIdEditar] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [busquedaAplicada, setBusquedaAplicada] = useState("");
  const [mensaje, setMensaje] = useState("");

  // CONSULTAR ARTÍCULOS
  const obtenerArticulos = async () => {
    try {
      const respuesta = await fetch(API);

      if (!respuesta.ok) {
        throw new Error("Error al consultar artículos");
      }

      const datos = await respuesta.json();
      setArticulos(datos);
    } catch (error) {
      setMensaje("Error al obtener los artículos");
      console.error(error);
    }
  };

  // CARGAR ARTÍCULOS AL ENTRAR
  useEffect(() => {
    obtenerArticulos();
  }, []);

  // MOSTRAR TODOS LOS ARTÍCULOS
  const mostrarTodos = () => {
    setBusqueda("");
    setBusquedaAplicada("");
    obtenerArticulos();
  };

  // LIMPIAR FORMULARIO
  const limpiarFormulario = () => {
    setNombre("");
    setPrecio("");
    setCategoria("Blusas");
    setTalla("M");
    setIdEditar(null);
  };

  // AGREGAR O ACTUALIZAR ARTÍCULO
  const agregarArticulo = async (e) => {
    e.preventDefault();

    if (!nombre.trim() || !precio) {
      setMensaje("Completa todos los campos");
      return;
    }

    const articulo = {
      nombre,
      precio: Number(precio),
      categoria,
      talla,
    };

    try {
      const respuesta = await fetch(
        idEditar !== null ? `${API}/${idEditar}` : API,
        {
          method: idEditar !== null ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(articulo),
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          datos.sqlMessage || datos.mensaje || "Error al guardar"
        );
      }

      setMensaje(
        idEditar !== null
          ? "Artículo actualizado correctamente"
          : "Artículo agregado correctamente"
      );

      limpiarFormulario();
      obtenerArticulos();

    } catch (error) {
      setMensaje("Error al guardar el artículo: " + error.message);
      console.error(error);
    }
  };

  // EDITAR ARTÍCULO
  const editarArticulo = (articulo) => {
    setIdEditar(articulo.id);
    setNombre(articulo.nombre);
    setPrecio(String(articulo.precio));
    setCategoria(articulo.categoria);
    setTalla(articulo.talla);

    setMensaje("");

    document.getElementById("form-articulos")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  // ELIMINAR ARTÍCULO
  const eliminarArticulo = async (id) => {
    const confirmar = window.confirm(
      "¿Estás segura de eliminar este artículo?"
    );

    if (!confirmar) return;

    try {
      const respuesta = await fetch(`${API}/${id}`, {
        method: "DELETE",
      });

      if (!respuesta.ok) {
        throw new Error("No se pudo eliminar el artículo");
      }

      setMensaje("Artículo eliminado correctamente");

      if (idEditar === id) {
        limpiarFormulario();
      }

      obtenerArticulos();

    } catch (error) {
      setMensaje("Error al eliminar el artículo");
      console.error(error);
    }
  };

  // BUSCAR POR ID
  const articulosFiltrados = articulos.filter((articulo) =>
    busquedaAplicada === "" ||
    String(articulo.id) === busquedaAplicada
  );

  return (
    <section id="articulos" className="seccion crud">

      <span className="etiqueta">ADMINISTRACIÓN</span>

      <h2>CRUD DE ARTÍCULOS</h2>

      <p>Administra las prendas de nuestra tienda.</p>

      {/* BOTÓN MOSTRAR TODOS */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        margin: "30px 0",
      }}>
        <button
          type="button"
          onClick={mostrarTodos}
          style={{
            background: "linear-gradient(135deg, #c59b91, #a87970)",
            color: "#ffffff",
            padding: "15px 35px",
            border: "none",
            borderRadius: "30px",
            cursor: "pointer",
            fontSize: "15px",
            fontWeight: "bold",
            letterSpacing: "0.5px",
            boxShadow: "0 5px 15px rgba(166, 111, 130, 0.25)",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-3px)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          ✿ Mostrar todos los artículos
        </button>
      </div>

      {/* FORMULARIO */}
      <form
        id="form-articulos"
        className="crud-form"
        onSubmit={agregarArticulo}
      >

        <input
          type="text"
          placeholder="Nombre de la prenda"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Precio"
          min="0"
          step="0.01"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          required
        />

        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        >
          <option>Blusas</option>
          <option>Vestidos</option>
          <option>Pantalones</option>
          <option>Faldas</option>
          <option>Conjuntos</option>
          <option>Accesorios</option>
        </select>

        <select
          value={talla}
          onChange={(e) => setTalla(e.target.value)}
        >
          <option>XS</option>
          <option>S</option>
          <option>M</option>
          <option>L</option>
          <option>XL</option>
          <option>Unitalla</option>
        </select>

        <button type="submit" className="btn-principal">
          {idEditar !== null
            ? "Actualizar artículo"
            : "Agregar artículo"}
        </button>

        {idEditar !== null && (
          <button
            type="button"
            className="btn-eliminar"
            onClick={limpiarFormulario}
          >
            Cancelar edición
          </button>
        )}

      </form>

      {/* MENSAJE */}
      {mensaje && (
        <p className="mensaje-crud">{mensaje}</p>
      )}

      {/* BUSCADOR */}
      <h2>Lista de artículos</h2>

      <div className="buscador-articulos">

        <input
          type="number"
          min="1"
          placeholder="Buscar por ID..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <button
          type="button"
          className="btn-principal"
          onClick={() => setBusquedaAplicada(busqueda.trim())}
        >
          Buscar
        </button>

      </div>

      {/* LISTA DE ARTÍCULOS */}
      <div className="articulos-grid">

        {articulosFiltrados.map((articulo) => (

          <article
            className="articulo-card"
            key={articulo.id}
          >

            <div className="articulo-icono">♡</div>

            <span className="articulo-categoria">
              {articulo.categoria}
            </span>

            <h3>{articulo.nombre}</h3>

            <p>ID: {articulo.id}</p>

            <p>Talla: {articulo.talla}</p>

            <strong>
              ${Number(articulo.precio).toFixed(2)} MXN
            </strong>

            <div className="acciones-articulos">

              <button
                type="button"
                className="btn-principal"
                onClick={() => editarArticulo(articulo)}
              >
                Editar
              </button>

              <button
                type="button"
                className="btn-eliminar"
                onClick={() => eliminarArticulo(articulo.id)}
              >
                Eliminar
              </button>

            </div>

          </article>

        ))}

      </div>

      {articulosFiltrados.length === 0 && (
        <p className="sin-articulos">
          No se encontraron artículos.
        </p>
      )}

    </section>
  );
}

export default Articulos;
