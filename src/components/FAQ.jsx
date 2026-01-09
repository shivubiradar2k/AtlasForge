import React from "react";
import "./FAQ.css";

const FAQ = () => {
  return (
    <section className="faq-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2>Frequently Asked Questions</h2>
          <p>Find answers to common questions about AtalsForge</p>
        </div>

        <div className="accordion" id="faqAccordion">

          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faq1"
              >
                What does AtalsForge do?
              </button>
            </h2>
            <div
              id="faq1"
              className="accordion-collapse collapse show"
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">
                AtalsForge provides AI solutions, web development, cloud services,
                and digital transformation for businesses.
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faq2"
              >
                Do you provide custom AI solutions?
              </button>
            </h2>
            <div
              id="faq2"
              className="accordion-collapse collapse"
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">
                Yes, we build custom AI solutions including chatbots,
                automation systems, and intelligent applications.
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faq3"
              >
                What technologies do you use?
              </button>
            </h2>
            <div
              id="faq3"
              className="accordion-collapse collapse"
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">
                We use React, Node.js, Python, AI/ML technologies, and cloud
                platforms like AWS and Azure.
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faq4"
              >
                How long does a project take?
              </button>
            </h2>
            <div
              id="faq4"
              className="accordion-collapse collapse"
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">
                Project timelines vary by complexity. Small projects take
                2–4 weeks, while larger projects have custom timelines.
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faq5"
              >
                Do you provide post-delivery support?
              </button>
            </h2>
            <div
              id="faq5"
              className="accordion-collapse collapse"
              data-bs-parent="#faqAccordion"
            >
              <div className="accordion-body">
                Yes, we offer maintenance, updates, and ongoing technical support
                after project delivery.
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FAQ;
