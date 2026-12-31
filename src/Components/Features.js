import React from "react";
import "./Features.css";

const Features = () => {
  return (
    <section className="features">
      
      <div className="section-header">
        <h2>Why Choose KANISHA</h2>
        <p>
          We offer the finest traditional jewelry with exceptional quality and service
        </p>
      </div>

      <div className="features-grid">

        <div className="feature-card">
          <div className="feature-icon">💎</div>
          <h3>Premium Quality</h3>
          <p>
            All our jewelry is crafted with the finest materials and attention to detail
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🚚</div>
          <h3>All India Delivery</h3>
          <p>
            We deliver our products to every corner of India with secure packaging
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📜</div>
          <h3>Authenticity Guaranteed</h3>
          <p>
            All our jewelry comes with a certificate of authenticity and purity
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🔄</div>
          <h3>Easy Returns</h3>
          <p>
            Not satisfied with your purchase? We offer hassle-free returns within 30 days
          </p>
        </div>

      </div>

    </section>
  );
};

export default Features;