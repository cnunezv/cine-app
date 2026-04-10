const express = require('express');
const cors = require('cors');
const carteleraRoutes = require('./routes/cartelera');
const peliculasRoutes = require('./routes/peliculas');
const promocionesRoutes = require('./routes/promociones');
const opinionesRoutes = require('./routes/opiniones');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/cartelera', carteleraRoutes);
app.use('/api/peliculas', peliculasRoutes);
app.use('/api/promociones', promocionesRoutes);
app.use('/api/opiniones', opinionesRoutes);

// Ruta raíz
app.get('/api', (req, res) => {
  res.json({
    mensaje: 'CineApp API v1.0',
    endpoints: {
      cartelera: '/api/cartelera/hoy',
      peliculas: '/api/peliculas',
      buscar: '/api/peliculas/buscar?titulo=&genero=',
      detalle: '/api/peliculas/:id',
      promociones: '/api/promociones',
      opiniones: '/api/opiniones'
    }
  });
});

app.listen(PORT, () => {
  console.log(`Servidor CineApp corriendo en http://localhost:${PORT}`);
});

module.exports = app;
