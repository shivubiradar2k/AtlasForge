import React from "react";
import "./Footer.css";
import logo from "../assets/footer-logo.png";

const Footer = () => {
  return (
    <footer className="footer  text-light pt-5">
      <div className="container">
        <div className="row">

          {/* Company Info */}
          <div className="col-md-4 mb-4">
            <div className="d-flex align-items-center mb-0">
              <img src={logo} alt="AtalsForge Logo" height="120" className="me-0" />
              
            </div>
            <p className="footer-text">
              AtalsForge is an AI-driven technology company delivering intelligent
              digital solutions to modern businesses.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-2 mb-4">
            <h6 className="footer-title">Quick Links</h6>
            <ul className="list-unstyled footer-links">
              <li><a href="#">Product</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Services</a></li>
              <li><a href="#">Company</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-md-3 mb-4">
            <h6 className="footer-title">Services</h6>
            <ul className="list-unstyled footer-links">
              <li><a href="#">AI Solutions</a></li>
              <li><a href="#">Web Development</a></li>
              <li><a href="#">Cloud Services</a></li>
              <li><a href="#">Data Analytics</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-3 mb-4">
            <h6 className="footer-title">Contact</h6>
            <p className="mb-1"> Remote, India</p>
            <p className="mb-1"> atalsforge@gmail.com</p>
            <p className="mb-1"> +91 63626 05838</p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom text-center pt-3 mt-4 border-top">
          <p className="mb-0">
            © {new Date().getFullYear()} AtalsForge. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
