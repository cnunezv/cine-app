import React, { useState } from 'react';
import PeliculaCard from '../components/PeliculaCard';

const GENEROS = ['Acción', 'Comedia', 'Drama', 'Terror', 'Ciencia Ficción', 'Animación', 'Romance', 'Aventura', 'Suspenso', 'Documental'];

function BusquedaPage({ apiUrl }) {
  const [titulo, setTitulo] = useState('');
  const [genero, setGenero] = useState('');
  const [resultados, setResultados] = useState([]);
  const [loading, setLoading] = useState(false);
  const [buscado, setBuscado] = useState(false);

  async function handleBuscar(e) {
    e.preventDefault();
    try {
      setLoading(true);
      setBuscado(true);
      const params = new URLSearchParams();
      if (titulo) params.append('titulo', titulo);
      if (genero) params.append('genero', genero);
      const response = await fetch(`${apiUrl}/peliculas/buscar?${params}`);
      const data = await response.json();
      setResultados(data.resultados || []);
    } catch (err) {
      console.error('Error en búsqueda:', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="busqueda-page">
      <h2>🔍 Buscar Películas</h2>
      <form className="busqueda-form" onSubmit={handleBuscar}>
        <div className="form-row">
          <input
            type="text"
            placeholder="Buscar por título..."
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            className="input-busqueda"
          />
          <select value={genero} onChange={(e) => setGenero(e.target.value)} className="select-genero">
            <option value="">Todos los géneros</option>
            {GENEROS.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
          <button type="submit" className="btn-buscar">Buscar</button>
        </div>
      </form>

      {loading && <div className="loading">Buscando...</div>}
      {buscado && !loading && resultados.length === 0 && (
        <p className="sin-resultados">No se encontraron películas con esos criterios.</p>
      )}
      <div className="peliculas-grid">
        {resultados.map(pelicula => (
          <PeliculaCard key={pelicula.id} pelicula={pelicula} />
        ))}
      </div>
    </div>
  );
}

export default BusquedaPage;
