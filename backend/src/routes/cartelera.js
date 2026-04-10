const express = require('express');
const router = express.Router();
const pool = require('../models/db');

// GET /api/cartelera/hoy - Obtener cartelera del día
router.get('/hoy', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT DISTINCT p.id, p.titulo_distribucion, p.titulo_original,
        p.duracion_minutos, p.clasificacion, p.resumen, p.poster_url,
        p.idioma_original, p.subtitulos_espanol,
        ARRAY_AGG(DISTINCT g.nombre) AS generos,
        JSON_AGG(DISTINCT jsonb_build_object(
          'hora', f.hora_inicio,
          'sala', s.nombre,
          'formato', s.formato,
          'cine', c.nombre
        )) AS funciones
      FROM peliculas p
      JOIN funciones f ON f.pelicula_id = p.id
      JOIN salas s ON s.id = f.sala_id
      JOIN cines c ON c.id = s.cine_id
      LEFT JOIN pelicula_genero pg ON pg.pelicula_id = p.id
      LEFT JOIN generos g ON g.id = pg.genero_id
      WHERE f.fecha = CURRENT_DATE AND f.activa = TRUE
      GROUP BY p.id
      ORDER BY p.titulo_distribucion
    `);
    res.json({ fecha: new Date().toISOString().split('T')[0], peliculas: result.rows });
  } catch (error) {
    console.error('Error al obtener cartelera:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// GET /api/cartelera/semana - Obtener cartelera de la semana
router.get('/semana', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT DISTINCT p.id, p.titulo_distribucion, p.duracion_minutos,
        p.clasificacion, p.poster_url,
        ARRAY_AGG(DISTINCT g.nombre) AS generos,
        JSON_AGG(DISTINCT jsonb_build_object(
          'fecha', f.fecha, 'dia', f.dia_semana,
          'hora', f.hora_inicio, 'sala', s.nombre, 'cine', c.nombre
        )) AS funciones
      FROM peliculas p
      JOIN funciones f ON f.pelicula_id = p.id
      JOIN salas s ON s.id = f.sala_id
      JOIN cines c ON c.id = s.cine_id
      LEFT JOIN pelicula_genero pg ON pg.pelicula_id = p.id
      LEFT JOIN generos g ON g.id = pg.genero_id
      WHERE f.fecha BETWEEN CURRENT_DATE AND CURRENT_DATE + 7 AND f.activa = TRUE
      GROUP BY p.id
      ORDER BY p.titulo_distribucion
    `);
    res.json({ peliculas: result.rows });
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

module.exports = router;
