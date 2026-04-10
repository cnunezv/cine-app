import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          <span className="logo-icon">🎬</span>
          <h1>CineApp</h1>
        </Link>
        <nav className="nav">
          <Link to="/">Cartelera</Link>
          <Link to="/buscar">Buscar</Link>
          <Link to="/promociones">Promociones</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
