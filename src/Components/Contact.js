import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form Data:", formData); // console ma show

    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, 3000);

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <section className="contact-container">

      {/* FORM */}
      <div className="contact-form">
        <h3>Send Us a Message</h3>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Your Name</label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              id="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea
              id="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="btn">
            Send Message
          </button>
        </form>
      </div>

      {/* CONTACT INFO */}
      <div className="contact-info">
        <h3>Contact Information</h3>

        <div className="contact-item">
          <div className="contact-icon">📍</div>
          <div>
            <h4>Store Address</h4>
            <p>Kanisha Jwellery Shop<br />Ahemedabad</p>
          </div>
        </div>

        <div className="contact-item">
          <div className="contact-icon">📞</div>
          <div>
            <h4>Phone</h4>
            <p>+91 98765 43210</p>
          </div>
        </div>

        <div className="contact-item">
          <div className="contact-icon">📧</div>
          <div>
            <h4>Email</h4>
            <p>info@kanishajewelry.com</p>
          </div>
        </div>

        <div className="contact-item">
          <div className="contact-icon">⏰</div>
          <div>
            <h4>Working Hours</h4>
            <p>
              Monday - Saturday: 10:00 AM - 8:00 PM <br />
              Sunday: 11:00 AM - 6:00 PM
            </p>
          </div>
        </div>

        {/* MAP */}
        <div className="map-container">
          <iframe
            title="map"
            src="https://www.google.com/maps?q=Karol+Bagh+New+Delhi&output=embed"
            loading="lazy"
          ></iframe>
        </div>
      </div>

      {/* POPUP */}
      {showPopup && (
        <div className="popup">
          Message Sent Successfully ✅
        </div>
      )}

    </section>
  );
};

export default Contact;