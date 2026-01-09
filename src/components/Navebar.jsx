import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/atalsforge-logo.png";
import "./Navebar.css";

const Navebar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark px-4">

      {/* Logo */}
      <Link className="navbar-brand d-flex align-items-center" to="/">
        <img src={logo} alt="AtalsForge Logo" height="40" className="me-2" />
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#companyNavbar"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="companyNavbar">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <Link className="nav-link" to="/services">Services</Link>
          </li>
           <li className="nav-item">
            <Link className="nav-link" to="/product">Product</Link>
          </li>
           <li className="nav-item">
            <Link className="nav-link" to="/blog">Blog</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/company">Company</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/contact">Contact</Link>
          </li>
        </ul>
      </div>

    </nav>
  );
};

export default Navebar;
