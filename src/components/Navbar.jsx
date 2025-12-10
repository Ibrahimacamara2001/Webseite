import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navigation() {
  const [expanded, setExpanded] = useState(false);
  const closeMenu = () => setExpanded(false);

  const location = useLocation();

  const isActive = (path) =>
    location.pathname.toLowerCase() === path.toLowerCase();

  return (
    <nav className="navbar   border-body">
      <div className="container-fluid">

        <Link className="navbar-brand" to="/" onClick={closeMenu}>
          Simple Digital
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-expanded={expanded}
          aria-label="Toggle navigation"
          onClick={() => setExpanded(!expanded)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${expanded ? "show" : ""}`} id="navbarNavDropdown">
          <ul className="navbar-nav">

            <li className="nav-item">
              <Link
                className={`nav-link ${isActive("/") ? "active fw-bold" : ""}`}
                to="/"
                onClick={closeMenu}
              >
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${isActive("/About") ? "active fw-bold" : ""}`}
                to="/About"
                onClick={closeMenu}
              >
                About Us
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${isActive("/Portfolio") ? "active fw-bold" : ""}`}
                to="/Portfolio"
                onClick={closeMenu}
              >
                Portfolio
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${isActive("/Contacts") ? "active fw-bold" : ""}`}
                to="/Contacts"
                onClick={closeMenu}
              >
                Contacts
              </Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navigation;
