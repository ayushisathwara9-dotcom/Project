import React, { useState, useEffect } from "react";
import "./Testimonials.css";

const testimonialsData = [
  {
    img: "https://picsum.photos/seed/customer1/100/100.jpg",
    text: `"I bought the Rajasthani Kundan necklace for my wedding and it was absolutely stunning! The craftsmanship is exquisite and I received so many compliments. KANISHA has become my go-to jewelry store."`,
    name: "Priya Sharma",
    location: "Mumbai, Maharashtra",
  },
  {
    img: "https://picsum.photos/seed/customer2/100/100.jpg",
    text: `"The Gujarati Patola earrings I ordered were even more beautiful than in the pictures. The delivery was quick and the packaging was very secure. I'm definitely ordering more pieces from KANISHA!"`,
    name: "Anjali Patel",
    location: "Ahmedabad, Gujarat",
  },
  {
    img: "https://picsum.photos/seed/customer3/100/100.jpg",
    text: `"I've been looking for authentic Punjabi jewelry for a long time and finally found it at KANISHA. The quality is outstanding and the prices are reasonable. Highly recommend!"`,
    name: "Gurpreet Kaur",
    location: "Chandigarh, Punjab",
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonialsData.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="testimonials">

      <div className="section-header">
        <h2>What Our Customers Say</h2>
        <p>Real experiences from our valued customers</p>
      </div>

      <div className="testimonial-slider">
        {testimonialsData.map((item, index) => (
          <div
            key={index}
            className={`testimonial-slide ${
              index === current ? "active" : ""
            }`}
          >
            <img src={item.img} alt="customer" className="testimonial-img" />

            <p className="testimonial-text">{item.text}</p>

            <div className="testimonial-author">
              {item.name}
              <span>{item.location}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="slider-dots">
        {testimonialsData.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === current ? "active" : ""}`}
            onClick={() => setCurrent(index)}
          ></span>
        ))}
      </div>

    </section>
  );
};

export default Testimonials;