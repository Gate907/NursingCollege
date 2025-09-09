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
          <li><NavLink to="/" end onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'active' : undefined}>Home</NavLink></li>
          <li><NavLink to="/faculty" onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'active' : undefined}>Faculty</NavLink></li>
          <li><NavLink to="/events" onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'active' : undefined}>Events</NavLink></li>
          <li><NavLink to="/news" onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'active' : undefined}>News</NavLink></li>
          <li><NavLink to="/documents" onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'active' : undefined}>Documents</NavLink></li>
          <li><NavLink to="/about" onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'active' : undefined}>About</NavLink></li>
          <li><NavLink to="/gallery" onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'active' : undefined}>Gallery</NavLink></li>
          <li><NavLink to="/departments" onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'active' : undefined}>Departments</NavLink></li>
          <li><NavLink to="/admissions" onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'active' : undefined}>Admissions</NavLink></li>
          <li><NavLink to="/contact" onClick={() => setIsOpen(false)} className={({ isActive }) => isActive ? 'active' : undefined}>Contact</NavLink></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

