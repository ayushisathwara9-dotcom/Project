import React, { useState } from "react";
import "./About.css";
import aboutimg from "../Assets/about.png";
import videoFile from "../Assets/vid1.mp4";

export default function About() {

  const [showVideo, setShowVideo] = useState(false);

  return (
    <section className="about-section">

      <div className="about-container">

        {/* LEFT IMAGE */}
        <div className="about-image">
          <img src={aboutimg} alt="Traditional Jewellery" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="about-content">
          <h2>About Our Jewellery</h2>

          <p>
            Our jewellery celebrates the rich traditions and timeless beauty of Indian culture.
            Each piece is inspired by traditional craftsmanship and designed to reflect elegance,
            heritage, and artistry.
          </p>

          <p>
            From Gujarati and Rajasthani designs to South Indian temple jewellery, our collection
            showcases the beauty of India's diverse traditions and skilled artisans.
          </p>

          <button className="about-btn" onClick={() => setShowVideo(true)}>
            About Us
          </button>
        </div>

      </div>

      {/* VIDEO MODAL */}
      {showVideo && (
        <div className="video-modal" onClick={() => setShowVideo(false)}>
          
          <div className="video-box" onClick={(e) => e.stopPropagation()}>
            
            <span 
              className="close-btn"
              onClick={() => setShowVideo(false)}
            >
              ×
            </span>

            <video controls autoPlay className="video-player">
              <source src={videoFile} type="video/mp4" />
            </video>

          </div>

        </div>
      )}

    </section>
  );
}