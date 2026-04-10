import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function DetallePeliculaPage({ apiUrl }) {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchDetalle(); }, [id]);

  async function fetchDetalle() {
    try {
      setLoading(true);
      const response = await fetch(`${apiUrl}/peliculas/${id}`);
      const result = await response.json();
      setData(result);
    } catch (err) {
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="loading">Cargando...</div>;
  if (!data) return <div className="error">Película no encontrada.</div>;

  const { pelicula, elenco, directores, opiniones, funciones } = data;
  const horas = Math.floor(pelicula.duracion_minutos / 60);
  const minutos = pelicula.duracion_minutos % 60;

  const calificacionEmoji = { 'Obra Maestra': '🌟', 'Muy Buena': '⭐', 'Buena': '👍', 'Regular': '😐', 'Mala': '👎' };

  return (
    <div className="detalle-page">
      <Link to="/" className="btn-volver">← Volver a cartelera</Link>

      <div className="detalle-header">
        <div className="detalle-poster"><span className="poster-placeholder-lg">🎬</span></div>
        <div className="detalle-info">
          <h2>{pelicula.titulo_distribucion}</h2>
          {pelicula.titulo_original !== pelicula.titulo_distribucion && (
            <p className="titulo-original">{pelicula.titulo_original}</p>
          )}
          <div className="detalle-meta">
            <span className="clasificacion">{pelicula.clasificacion}</span>
            <span>{horas}h {minutos}min</span>
            <span>{pelicula.anio_produccion}</span>
            <span>{pelicula.idioma_original}</span>
            {pelicula.subtitulos_espanol && <span>Sub. Español</span>}
          </div>
          <div className="generos">
            {pelicula.generos?.map((g, i) => <span key={i} className="genero-tag">{g}</span>)}
          </div>
          <p className="resumen">{pelicula.resumen}</p>
        </div>
      </div>

      {/* Director */}
      <section className="seccion">
        <h3>🎬 Dirección</h3>
        <div className="personas-list">
          {directores.map((d, i) => <span key={i} className="persona">{d.nombre}</span>)}
        </div>
      </section>

      {/* Elenco */}
      <section className="seccion">
        <h3>🎭 Elenco</h3>
        <div className="elenco-grid">
          {elenco.map((actor, i) => (
            <div key={i} className="actor-card">
              <strong>{actor.nombre}</strong>
              <span>como {actor.personaje}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Funciones */}
      {funciones.length > 0 && (
        <section className="seccion">
          <h3>📅 Funciones disponibles</h3>
          <div className="funciones-list">
            {funciones.map((f, i) => (
              <div key={i} className="funcion-item">
                <span className="funcion-dia">{f.dia_semana}</span>
                <span className="funcion-hora">{f.hora_inicio?.substring(0, 5)}</span>
                <span>{f.sala} ({f.formato})</span>
                <span>{f.cine}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Opiniones */}
      <section className="seccion">
        <h3>💬 Opiniones ({opiniones.length})</h3>
        {opiniones.length === 0 ? (
          <p>No hay opiniones aún. ¡Sé el primero en opinar!</p>
        ) : (
          <div className="opiniones-list">
            {opiniones.map((op, i) => (
              <div key={i} className="opinion-card">
                <div className="opinion-header">
                  <strong>{op.nombre_critico}</strong>
                  {op.edad && <span>, {op.edad} años</span>}
                  <span className="opinion-calificacion">
                    {calificacionEmoji[op.calificacion]} {op.calificacion}
                  </span>
                </div>
                <p className="opinion-comentario">{op.comentario}</p>
                <span className="opinion-fecha">
                  {new Date(op.fecha_registro).toLocaleDateString('es-CL')}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default DetallePeliculaPage;
