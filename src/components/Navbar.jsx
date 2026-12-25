import React from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        EventHub
      </NavLink>

      <div className="nav-links">
        <NavLink to="/" end>Events</NavLink>
        <NavLink to="/create">Create Event</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;