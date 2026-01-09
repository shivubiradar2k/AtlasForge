import React from "react";
import "./Hero.css";
import video from "../assets/video.mp4";

const Hero = () => {
  return (
    <section className="hero-section">
      
      {/* Background Video */}
      <video
        className="hero-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}
      <div className="hero-overlay"></div>

      {/* Content */}
      <div className="hero-content">
        <h1>Build the Future with AI</h1>
        <p>
          AtalsForge delivers intelligent, scalable, and innovative AI solutions
          for modern businesses.
        </p>
        <div className="hero-buttons">
          <button className="btn btn-primary me-3">Get Started</button>
          <button className="btn btn-outline-light">Learn More</button>
        </div>
      </div>

    </section>
  );
};

export default Hero;
