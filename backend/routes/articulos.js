
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR TODOS LOS ARTÍCULOS
router.get("/", (req, res) => {
  conexion.query("SELECT * FROM articulos", (error, resultados) => {
    if (error) {
      return res.status(500).json(error);
    }

    res.json(resultados);
  });
});

// BUSCAR ARTÍCULO POR ID
router.get("/:id", (req, res) => {
  const id = req.params.id;

  conexion.query(
    "SELECT * FROM articulos WHERE idarticulo = ?",
    [id],
    (error, resultados) => {
      if (error) {
        return res.status(500).json(error);
      }

      res.json(resultados);
    }
  );
});

// AGREGAR ARTÍCULO
router.post("/", (req, res) => {
  const { nombre, precio, categoria, talla } = req.body;

  const sql = `
    INSERT INTO articulos
    (nombre, precio, idfabricante, categoria, talla)
    VALUES (?, ?, NULL, ?, ?)
  `;

  conexion.query(
    sql,
    [nombre, precio, categoria, talla],
    (error, resultado) => {
      if (error) {
        return res.status(500).json(error);
      }

      res.json({
        mensaje: "Artículo agregado correctamente",
        id: resultado.insertId
      });
    }
  );
});

// EDITAR ARTÍCULO
router.put("/:id", (req, res) => {
  const { nombre, precio, categoria, talla } = req.body;
  const id = req.params.id;

  const sql = `
    UPDATE articulos
    SET nombre = ?, precio = ?, categoria = ?, talla = ?
    WHERE idarticulo = ?
  `;

  conexion.query(
    sql,
    [nombre, precio, categoria, talla, id],
    (error) => {
      if (error) {
        return res.status(500).json(error);
      }

      res.json({ mensaje: "Artículo actualizado correctamente" });
    }
  );
});

// ELIMINAR ARTÍCULO
router.delete("/:id", (req, res) => {
  const id = req.params.id;

  conexion.query(
    "DELETE FROM articulos WHERE idarticulo = ?",
    [id],
    (error) => {
      if (error) {
        return res.status(500).json(error);
      }

      res.json({ mensaje: "Artículo eliminado correctamente" });
    }
  );
});

module.exports = router;
