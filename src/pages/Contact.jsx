import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  // ✅ 1. State added
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  // ✅ 2. Handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ 3. Handle form submit + API call
  const handleSubmit = async (e) => {
    e.preventDefault(); // stop page reload
    setStatus("Sending...");

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (data.success) {
        setStatus("✅ Message sent successfully!");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("❌ Failed to send message");
      }
    } catch (error) {
      setStatus("❌ Server error");
    }
  };

  return (
    <section className="contact-page">

      {/* Page Header */}
      <div className="contact-hero">
        <div className="container text-center">
          <h1>Contact Us</h1>
          <p>We’d love to hear from you. Let’s talk.</p>
        </div>
      </div>

      {/* Contact Content */}
      <div className="container py-5">
        <div className="row">

          {/* Contact Form */}
          <div className="col-md-7 mb-4">
            <div className="contact-form">
              <h3 className="mb-4">Send us a message</h3>

              {/* ✅ form connected */}
              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Your email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea
                    name="message"
                    className="form-control"
                    rows="5"
                    placeholder="Your message"
                    value={form.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary">
                  Send Message
                </button>

                {/* ✅ Status message */}
                {status && <p className="mt-3">{status}</p>}
              </form>
            </div>
          </div>

          {/* Contact Info (NO CHANGE) */}
          <div className="col-md-5 mb-4">
            <div className="contact-info">
              <h3 className="mb-4">Get in touch</h3>

              <p><strong>Address:</strong> Remote, India</p>
              <p><strong>Email:</strong> atalsforge@gmail.com</p>
              <p><strong>Phone:</strong> +91 63626 05838</p>

              <div className="contact-note mt-4">
                <p>
                  Our team will respond within 24 hours.
                  Let’s build something amazing together.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
};

export default Contact;
