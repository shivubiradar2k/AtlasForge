import React from "react";
import "./Company.css";

const Company = () => {
  return (
    <section className="company-page">

      {/* Page Header */}
      <div className="company-hero">
        <div className="container text-center">
          <h1>About AtalsForge</h1>
          <p>Building intelligent solutions for the future</p>
        </div>
      </div>

      {/* About Section */}
      <div className="container py-5">
        <div className="row align-items-center">

          <div className="col-md-6 mb-4">
            <h2>Who We Are</h2>
            <p>
              AtalsForge is an AI-driven technology company focused on building
              intelligent, scalable, and secure digital products. We help
              businesses transform ideas into impactful solutions.
            </p>
            <p>
              Our team blends innovation, engineering excellence, and deep
              industry knowledge to deliver real-world value.
            </p>
          </div>

          <div className="col-md-6 mb-4">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
              alt="Team work"
              className="img-fluid rounded"
            />
          </div>

        </div>
      </div>

      {/* Mission & Vision */}
      <div className="company-mission py-5">
        <div className="container">
          <div className="row text-center">

            <div className="col-md-6 mb-4">
              <h3>Our Mission</h3>
              <p>
                To empower businesses with intelligent technology solutions that
                drive growth, efficiency, and innovation.
              </p>
            </div>

            <div className="col-md-6 mb-4">
              <h3>Our Vision</h3>
              <p>
                To become a trusted global technology partner delivering
                AI-powered digital transformation.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="container py-5">
        <h2 className="text-center mb-4">Why Choose AtalsForge</h2>
        <div className="row text-center">

          <div className="col-md-3 mb-4">
            <div className="feature-box">
              <h5>Innovation</h5>
              <p>Cutting-edge AI and modern technology</p>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="feature-box">
              <h5>Expert Team</h5>
              <p>Skilled professionals with deep expertise</p>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="feature-box">
              <h5>Scalable Solutions</h5>
              <p>Built to grow with your business</p>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="feature-box">
              <h5>Trusted Partner</h5>
              <p>Long-term collaboration & support</p>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
};

export default Company;
