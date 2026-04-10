import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import CarteleraPage from './pages/CarteleraPage';
import DetallePeliculaPage from './pages/DetallePeliculaPage';
import BusquedaPage from './pages/BusquedaPage';
import PromocionesPage from './pages/PromocionesPage';
import './styles/App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<CarteleraPage apiUrl={API_URL} />} />
            <Route path="/buscar" element={<BusquedaPage apiUrl={API_URL} />} />
            <Route path="/pelicula/:id" element={<DetallePeliculaPage apiUrl={API_URL} />} />
            <Route path="/promociones" element={<PromocionesPage apiUrl={API_URL} />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>CineApp © 2026 - Sistema Web de Cartelera de Cine</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
