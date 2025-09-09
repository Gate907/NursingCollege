import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar" role="navigation" aria-label="Main">
      <div className="container navbar__inner">
        <button
          className="navbar__toggle"
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((v) => !v)}
        >
          ☰ Menu
        </button>
        <ul id="primary-navigation" className={`navbar__list ${isOpen ? 'is-open' : ''}`}>
          <li><NavLink to="/" end className={({ isActive }) => isActive ? 'active' : undefined}>Home</NavLink></li>
          <li><NavLink to="/faculty" className={({ isActive }) => isActive ? 'active' : undefined}>Faculty</NavLink></li>
          <li><NavLink to="/events" className={({ isActive }) => isActive ? 'active' : undefined}>Events</NavLink></li>
          <li><NavLink to="/news" className={({ isActive }) => isActive ? 'active' : undefined}>News</NavLink></li>
          <li><NavLink to="/documents" className={({ isActive }) => isActive ? 'active' : undefined}>Documents</NavLink></li>
          <li><NavLink to="/about" className={({ isActive }) => isActive ? 'active' : undefined}>About</NavLink></li>
          <li><NavLink to="/gallery" className={({ isActive }) => isActive ? 'active' : undefined}>Gallery</NavLink></li>
          <li><NavLink to="/departments" className={({ isActive }) => isActive ? 'active' : undefined}>Departments</NavLink></li>
          <li><NavLink to="/admissions" className={({ isActive }) => isActive ? 'active' : undefined}>Admissions</NavLink></li>
          <li><NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : undefined}>Contact</NavLink></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

