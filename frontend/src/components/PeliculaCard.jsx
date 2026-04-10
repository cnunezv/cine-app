import React from 'react';
import { Link } from 'react-router-dom';

function PeliculaCard({ pelicula }) {
  const { id, titulo_distribucion, duracion_minutos, clasificacion, generos, funciones } = pelicula;

  const horas = Math.floor(duracion_minutos / 60);
  const minutos = duracion_minutos % 60;

  return (
    <div className="pelicula-card">
      <div className="pelicula-poster">
        <span className="poster-placeholder">🎬</span>
      </div>
      <div className="pelicula-info">
        <Link to={`/pelicula/${id}`}>
          <h3 className="pelicula-titulo">{titulo_distribucion}</h3>
        </Link>
        <div className="pelicula-meta">
          <span className="clasificacion">{clasificacion}</span>
          <span className="duracion">{horas}h {minutos}min</span>
        </div>
        <div className="pelicula-generos">
          {generos && generos.map((g, i) => (
            <span key={i} className="genero-tag">{g}</span>
          ))}
        </div>
        {funciones && (
          <div className="pelicula-funciones">
            <strong>Funciones hoy:</strong>
            <div className="horarios">
              {funciones.map((f, i) => (
                <span key={i} className="horario">
                  {f.hora?.substring(0, 5)} - {f.sala} ({f.cine})
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PeliculaCard;
