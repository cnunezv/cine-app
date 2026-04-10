import React, { useState, useEffect } from 'react';
import PeliculaCard from '../components/PeliculaCard';

function CarteleraPage({ apiUrl }) {
  const [peliculas, setPeliculas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCartelera();
  }, []);

  async function fetchCartelera() {
    try {
      setLoading(true);
      const response = await fetch(`${apiUrl}/cartelera/hoy`);
      const data = await response.json();
      setPeliculas(data.peliculas || []);
    } catch (err) {
      setError('Error al cargar la cartelera. Intente nuevamente.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="loading">Cargando cartelera...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="cartelera-page">
      <h2>🎬 Cartelera de Hoy</h2>
      <p className="fecha-hoy">{new Date().toLocaleDateString('es-CL', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      {peliculas.length === 0 ? (
        <p className="sin-resultados">No hay películas en cartelera para hoy.</p>
      ) : (
        <div className="peliculas-grid">
          {peliculas.map(pelicula => (
            <PeliculaCard key={pelicula.id} pelicula={pelicula} />
          ))}
        </div>
      )}
    </div>
  );
}

export default CarteleraPage;
