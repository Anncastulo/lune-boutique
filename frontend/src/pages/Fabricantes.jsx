
import { useEffect, useState } from "react";

function Fabricantes() {
  const API = "https://lune-boutique-backend.onrender.com/fabricantes";

  const [fabricantes, setFabricantes] = useState([]);
  const [nombre, setNombre] = useState("");
  const [pais, setPais] = useState("");
  const [fechaFundacion, setFechaFundacion] = useState("");
  const [idEditar, setIdEditar] = useState(null);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const [busqueda, setBusqueda] = useState("");
  const [busquedaAplicada, setBusquedaAplicada] = useState("");

  // CONSULTAR FABRICANTES
  const obtenerFabricantes = async () => {
    try {
      const respuesta = await fetch(API);

      if (!respuesta.ok) {
        throw new Error("No fue posible consultar los fabricantes");
      }

      const datos = await respuesta.json();
      setFabricantes(datos);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

 
// CARGAR FABRICANTES AL INICIAR
useEffect(() => {
  obtenerFabricantes();
}, []);

  // LIMPIAR FORMULARIO
  const limpiarFormulario = () => {
    setNombre("");
    setPais("");
    setFechaFundacion("");
    setIdEditar(null);
    setMensaje("");
    setError("");
  };

  // REGISTRAR O ACTUALIZAR FABRICANTE
  const guardarFabricante = async (e) => {
    e.preventDefault();

    const datos = {
      nombre: nombre,
      pais: pais,
      fecha_fundacion: fechaFundacion
    };

    try {
      const url = idEditar
        ? `${API}/${idEditar}`
        : API;

      const metodo = idEditar ? "PUT" : "POST";

      const respuesta = await fetch(url, {
        method: metodo,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.message || "No se pudo guardar el fabricante"
        );
      }

      setMensaje(
        idEditar
          ? "Fabricante actualizado correctamente"
          : "Fabricante registrado correctamente"
      );

      setNombre("");
      setPais("");
      setFechaFundacion("");
      setIdEditar(null);

      await obtenerFabricantes();

    } catch (err) {
      setError(err.message);
    }
  };

  // EDITAR FABRICANTE
  const editarFabricante = (fabricante) => {
    setIdEditar(fabricante.idfabricante);
    setNombre(fabricante.nombre || "");
    setPais(fabricante.pais || "");

    setFechaFundacion(
      fabricante.fecha_fundacion
        ? String(fabricante.fecha_fundacion).slice(0, 10)
        : ""
    );

    setMensaje("");
    setError("");

    // SUBIR AL FORMULARIO PARA EDITAR
    document.getElementById("form-fabricante")?.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  };

  // ELIMINAR FABRICANTE
  const eliminarFabricante = async (id) => {
    const confirmar = window.confirm(
      "¿Estás seguro de eliminar este fabricante?"
    );

    if (!confirmar) return;

    try {
      const respuesta = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.message || "No se pudo eliminar"
        );
      }

      setMensaje(
        resultado.mensaje || "Fabricante eliminado correctamente"
      );

      await obtenerFabricantes();

    } catch (err) {
      setError(err.message);
    }
  };

  // BUSCAR POR ID
  const fabricantesFiltrados = fabricantes.filter((fabricante) =>
    busquedaAplicada === "" ||
    String(fabricante.idfabricante) === busquedaAplicada
  );

  return (
    <div id="fabricantes" className="p-6 scroll-mt-24">

      <h1 className="text-2xl font-bold mb-2">
        CRUD DE FABRICANTES
      </h1>

      <p className="mb-6">
        Administración de fabricantes de LUNÉ BOUTIQUE!!!.
      </p>

      {/* FORMULARIO */}

      <div id="form-fabricante">

        <h2 className="text-xl font-semibold mb-4">
          {idEditar ? "Actualizar fabricante" : "Registrar fabricante"}
        </h2>

        <form onSubmit={guardarFabricante} className="space-y-4">

          <div>
            <label>Nombre del fabricante</label>

            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. FENDI"
              required
              className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label>País</label>

            <input
              type="text"
              value={pais}
              onChange={(e) => setPais(e.target.value)}
              placeholder="Ej. Corea del Sur"
              required
              className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label>Fecha de fundación</label>

            <input
              type="date"
              value={fechaFundacion}
              onChange={(e) => setFechaFundacion(e.target.value)}
              required
              className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
          >
            {idEditar ? "Actualizar fabricante" : "Guardar fabricante"}
          </button>

          <button
            type="button"
            onClick={limpiarFormulario}
            className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-3 rounded-lg ml-2"
          >
            Limpiar
          </button>

        </form>

      </div>

      {/* MENSAJES */}

      {mensaje && (
        <div className="bg-green-100 text-green-700 p-3 rounded-lg mt-4">
          {mensaje}
        </div>
      )}

      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded-lg mt-4">
          {error}
        </div>
      )}

      {/* TABLA */}

      <h2 className="text-xl font-semibold mt-8 mb-4">
        Lista de fabricantes
      </h2>

      {/* BUSCADOR POR ID */}

      <div className="flex gap-2 mb-4">

        <input
          type="number"
          min="1"
          placeholder="Buscar por ID..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="border border-gray-300 rounded-lg p-3"
        />

        <button
          type="button"
          onClick={() => setBusquedaAplicada(busqueda.trim())}
          className="bg-pink-400 hover:bg-pink-500 text-white px-5 py-2 rounded-lg"
        >
          Buscar
        </button>

        <button
          type="button"
          onClick={() => {
            setBusqueda("");
            setBusquedaAplicada("");
          }}
          className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded-lg"
        >
          Mostrar todos
        </button>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full border-collapse border border-gray-300">

          <thead className="bg-gray-100">
            <tr>
              <th className="border p-3">ID</th>
              <th className="border p-3">Fabricante</th>
              <th className="border p-3">País</th>
              <th className="border p-3">Fecha de fundación</th>
              <th className="border p-3">Acciones</th>
            </tr>
          </thead>

          <tbody>

            {fabricantesFiltrados.map((fabricante) => (
              <tr key={fabricante.idfabricante}>

                <td className="border p-3">
                  {fabricante.idfabricante}
                </td>

                <td className="border p-3">
                  {fabricante.nombre}
                </td>

                <td className="border p-3">
                  {fabricante.pais}
                </td>

                <td className="border p-3">
                  {String(fabricante.fecha_fundacion).slice(0, 10)}
                </td>

                <td className="border p-3 space-x-2">

                  <button
                    type="button"
                    onClick={() => editarFabricante(fabricante)}
                    className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-2 rounded-lg"
                  >
                    Editar
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      eliminarFabricante(fabricante.idfabricante)
                    }
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg"
                  >
                    Eliminar
                  </button>

                </td>

              </tr>
            ))}

            {fabricantesFiltrados.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center p-4">
                  No se encontraron fabricantes.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Fabricantes;
