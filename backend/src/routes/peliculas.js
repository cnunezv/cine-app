const express = require('express');
const router = express.Router();
const pool = require('../models/db');

// GET /api/peliculas/buscar?titulo=&genero= - Buscar películas
router.get('/buscar', async (req, res) => {
  try {
    const { titulo, genero, clasificacion, idioma, page = 1 } = req.query;
    const limit = 10;
    const offset = (page - 1) * limit;
    let conditions = [];
    let params = [];
    let paramCount = 0;

    if (titulo) {
      paramCount++;
      conditions.push(`p.titulo_distribucion ILIKE $${paramCount}`);
      params.push(`%${titulo}%`);
    }
    if (genero) {
      paramCount++;
      conditions.push(`g.nombre ILIKE $${paramCount}`);
      params.push(genero);
    }
    if (clasificacion) {
      paramCount++;
      conditions.push(`p.clasificacion = $${paramCount}`);
      params.push(clasificacion);
    }
    if (idioma) {
      paramCount++;
      conditions.push(`p.idioma_original ILIKE $${paramCount}`);
      params.push(`%${idioma}%`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    params.push(limit, offset);
    const result = await pool.query(`
      SELECT DISTINCT p.id, p.titulo_distribucion, p.titulo_original,
        p.duracion_minutos, p.clasificacion, p.poster_url, p.anio_produccion,
        ARRAY_AGG(DISTINCT g.nombre) AS generos
      FROM peliculas p
      LEFT JOIN pelicula_genero pg ON pg.pelicula_id = p.id
      LEFT JOIN generos g ON g.id = pg.genero_id
      ${whereClause}
      GROUP BY p.id
      ORDER BY p.titulo_distribucion
      LIMIT $${paramCount + 1} OFFSET $${paramCount + 2}
    `, params);

    res.json({ pagina: parseInt(page), resultados: result.rows });
  } catch (error) {
    console.error('Error en búsqueda:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// GET /api/peliculas/:id - Detalle de película
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Info de la película
    const pelicula = await pool.query(`
      SELECT p.*, ARRAY_AGG(DISTINCT g.nombre) AS generos
      FROM peliculas p
      LEFT JOIN pelicula_genero pg ON pg.pelicula_id = p.id
      LEFT JOIN generos g ON g.id = pg.genero_id
      WHERE p.id = $1
      GROUP BY p.id
    `, [id]);

    if (pelicula.rows.length === 0) {
      return res.status(404).json({ error: 'Película no encontrada' });
    }

    // Elenco
    const elenco = await pool.query(`
      SELECT pe.nombre, e.personaje, e.orden
      FROM elenco e
      JOIN personas pe ON pe.id = e.persona_id
      WHERE e.pelicula_id = $1
      ORDER BY e.orden
    `, [id]);

    // Director
    const director = await pool.query(`
      SELECT pe.nombre
      FROM directores d
      JOIN personas pe ON pe.id = d.persona_id
      WHERE d.pelicula_id = $1
    `, [id]);

    // Opiniones
    const opiniones = await pool.query(`
      SELECT nombre_critico, edad, fecha_registro, calificacion, comentario
      FROM opiniones
      WHERE pelicula_id = $1
      ORDER BY fecha_registro DESC
    `, [id]);

    // Funciones disponibles
    const funciones = await pool.query(`
      SELECT f.dia_semana, f.hora_inicio, f.fecha, s.nombre AS sala,
        s.formato, c.nombre AS cine
      FROM funciones f
      JOIN salas s ON s.id = f.sala_id
      JOIN cines c ON c.id = s.cine_id
      WHERE f.pelicula_id = $1 AND f.activa = TRUE AND f.fecha >= CURRENT_DATE
      ORDER BY f.fecha, f.hora_inicio
    `, [id]);

    res.json({
      pelicula: pelicula.rows[0],
      elenco: elenco.rows,
      directores: director.rows,
      opiniones: opiniones.rows,
      funciones: funciones.rows
    });
  } catch (error) {
    console.error('Error al obtener detalle:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// GET /api/peliculas - Listar todas las películas
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT p.id, p.titulo_distribucion, p.duracion_minutos,
        p.clasificacion, p.poster_url, p.estado,
        ARRAY_AGG(DISTINCT g.nombre) AS generos
      FROM peliculas p
      LEFT JOIN pelicula_genero pg ON pg.pelicula_id = p.id
      LEFT JOIN generos g ON g.id = pg.genero_id
      GROUP BY p.id
      ORDER BY p.titulo_distribucion
    `);
    res.json({ peliculas: result.rows });
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

module.exports = router;
