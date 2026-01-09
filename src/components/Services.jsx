import React from "react";
import "./Services.css";

const Services = () => {
  return (
    <section className="services-page">

      {/* Page Header */}
      <div className="services-hero">
        <div className="container text-center">
          <h1>Our Services</h1>
          <p>Smart solutions tailored to your business needs</p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="container py-5">
        <div className="row">

          <div className="col-md-4 mb-4">
            <div className="service-card">
              <h4>AI Solutions</h4>
              <p>
                Custom AI models, chatbots, automation, and intelligent systems
                to accelerate your business growth.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="service-card">
              <h4>Web Development</h4>
              <p>
                Modern, responsive, and scalable web applications using
                cutting-edge technologies.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="service-card">
              <h4>Cloud & DevOps</h4>
              <p>
                Secure cloud infrastructure, CI/CD pipelines, and deployment
                solutions.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="service-card">
              <h4>Data Analytics</h4>
              <p>
                Turn raw data into actionable insights with dashboards,
                reporting, and analytics.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="service-card">
              <h4>UI/UX Design</h4>
              <p>
                User-centered designs that deliver seamless and engaging digital
                experiences.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="service-card">
              <h4>Maintenance & Support</h4>
              <p>
                Continuous monitoring, updates, and technical support to ensure
                smooth operations.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Process Section */}
      <div className="services-process py-5">
        <div className="container text-center">
          <h2 className="mb-4">How We Work</h2>
          <div className="row">

            <div className="col-md-3 mb-3">
              <div className="process-step">
                <span>01</span>
                <h6>Discover</h6>
                <p>Understanding your goals and challenges</p>
              </div>
            </div>

            <div className="col-md-3 mb-3">
              <div className="process-step">
                <span>02</span>
                <h6>Design</h6>
                <p>Crafting a scalable and user-friendly solution</p>
              </div>
            </div>

            <div className="col-md-3 mb-3">
              <div className="process-step">
                <span>03</span>
                <h6>Develop</h6>
                <p>Building with modern and secure technologies</p>
              </div>
            </div>

            <div className="col-md-3 mb-3">
              <div className="process-step">
                <span>04</span>
                <h6>Deliver</h6>
                <p>Deploy, test, and support continuously</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="services-cta text-center py-5">
        <h2>Need a Custom Solution?</h2>
        <p>Let’s discuss how AtalsForge can help your business</p>
        <button className="btn btn-primary mt-3">Get in Touch</button>
      </div>

    </section>
  );
};

export default Services;
