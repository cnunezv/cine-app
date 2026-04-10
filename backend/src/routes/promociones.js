const express = require('express');
const router = express.Router();
const pool = require('../models/db');

// GET /api/promociones - Listar promociones activas
router.get('/', async (req, res) => {
  try {
    const { cine_id } = req.query;
    let query = `
      SELECT pr.id, pr.descripcion, pr.descuento, pr.condiciones,
        c.nombre AS cine, p.titulo_distribucion AS pelicula,
        f.dia_semana, f.hora_inicio
      FROM promociones pr
      LEFT JOIN cines c ON c.id = pr.cine_id
      LEFT JOIN funciones f ON f.id = pr.funcion_id
      LEFT JOIN peliculas p ON p.id = f.pelicula_id
      WHERE pr.activa = TRUE
    `;
    const params = [];
    if (cine_id) {
      params.push(cine_id);
      query += ` AND pr.cine_id = $1`;
    }
    query += ` ORDER BY pr.descuento DESC`;
    const result = await pool.query(query, params);
    res.json({ promociones: result.rows });
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

module.exports = router;
