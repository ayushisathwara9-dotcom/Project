import React from "react";
import "./Tradition.css";
import { Link } from "react-router-dom";
import gujarati from "../Assets/gujarati.png";
import rajasthani from "../Assets/rajasthani.png";
import marathi2 from "../Assets/marathi2.png";
import south from "../Assets/south.png";

export default function Tradition() {
  return (
    <section className="tradition-section">
      <h2 className="tradition-title">Jewellery by Tradition</h2>

      <div className="tradition-container">

  <Link to="/gujarat" className="tradition-card">
    <img src={gujarati} alt="Gujarati Jewellery" />
    <h3>Gujarati Traditional</h3>
  </Link>

  <Link to="/rajasthan" className="tradition-card">
    <img src={rajasthani} alt="Rajasthani Jewellery" />
    <h3>Rajasthani Traditional</h3>
  </Link>

  <Link to="/marath" className="tradition-card">
    <img src={marathi2} alt="Marathi Jewellery" />
    <h3>Maharashtrian Traditional</h3>
  </Link>

  <Link to="/sout" className="tradition-card">
    <img src={south} alt="South Indian Jewellery" />
    <h3>South Indian Traditional</h3>
  </Link>


      </div>
    </section>
  );
}