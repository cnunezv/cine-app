import React, { useState, useEffect } from 'react';

function PromocionesPage({ apiUrl }) {
  const [promociones, setPromociones] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchPromociones(); }, []);

  async function fetchPromociones() {
    try {
      const response = await fetch(`${apiUrl}/promociones`);
      const data = await response.json();
      setPromociones(data.promociones || []);
    } catch (err) {
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="loading">Cargando promociones...</div>;

  return (
    <div className="promociones-page">
      <h2>🎉 Promociones</h2>
      {promociones.length === 0 ? (
        <p className="sin-resultados">No hay promociones disponibles actualmente.</p>
      ) : (
        <div className="promociones-grid">
          {promociones.map((promo, i) => (
            <div key={i} className="promo-card">
              <div className="promo-descuento">{promo.descuento}% OFF</div>
              <h3>{promo.descripcion}</h3>
              {promo.pelicula && <p>Película: {promo.pelicula}</p>}
              <p className="promo-cine">📍 {promo.cine}</p>
              {promo.condiciones && <p className="promo-condiciones">{promo.condiciones}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PromocionesPage;
