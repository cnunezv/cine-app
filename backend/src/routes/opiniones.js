const express = require('express');
const router = express.Router();
const pool = require('../models/db');

// POST /api/opiniones - Registrar opinión
router.post('/', async (req, res) => {
  try {
    const { pelicula_id, nombre_critico, edad, calificacion, comentario } = req.body;

    // Validaciones
    if (!pelicula_id || !nombre_critico || !calificacion || !comentario) {
      return res.status(400).json({ error: 'Campos requeridos: pelicula_id, nombre_critico, calificacion, comentario' });
    }
    const calificacionesValidas = ['Obra Maestra', 'Muy Buena', 'Buena', 'Regular', 'Mala'];
    if (!calificacionesValidas.includes(calificacion)) {
      return res.status(400).json({ error: `Calificación inválida. Opciones: ${calificacionesValidas.join(', ')}` });
    }

    // Obtener siguiente número de opinión para la película
    const maxNum = await pool.query(
      'SELECT COALESCE(MAX(numero_opinion), 0) + 1 AS next_num FROM opiniones WHERE pelicula_id = $1',
      [pelicula_id]
    );

    const result = await pool.query(`
      INSERT INTO opiniones (pelicula_id, nombre_critico, edad, calificacion, comentario, numero_opinion)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `, [pelicula_id, nombre_critico, edad, calificacion, comentario, maxNum.rows[0].next_num]);

    res.status(201).json({ opinion: result.rows[0] });
  } catch (error) {
    console.error('Error al registrar opinión:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// GET /api/opiniones/:pelicula_id - Obtener opiniones de una película
router.get('/:pelicula_id', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT * FROM opiniones WHERE pelicula_id = $1 ORDER BY fecha_registro DESC
    `, [req.params.pelicula_id]);
    res.json({ opiniones: result.rows });
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

module.exports = router;
