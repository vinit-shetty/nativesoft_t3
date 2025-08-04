

import React, { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [navOpen, setNavOpen] = useState(false);
  return (
    <header className="header">
      <div className="container">
        <h1><span className="accent">Travel & Life</span> Blog</h1>
        <nav id="nav-menu">
          <ul className={navOpen ? "active" : ""}>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/blogs">Blogs</Link></li>
          </ul>
          <button id="nav-toggle" onClick={() => setNavOpen((v) => !v)} aria-label="Toggle navigation">☰</button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
