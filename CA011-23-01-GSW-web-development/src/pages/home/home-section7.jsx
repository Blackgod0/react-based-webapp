import React from "react";
import { useNavigate } from "react-router-dom";
import './home-styles/home-section7.scss';
import mapImage from '../../assets/images/home-section7-image.png'; // Replace with actual path

const HomeSection7 = () => {
  const navigate = useNavigate();

  return (
    <div className="home-section7">
      <div className="home-section7__content">
        <h2>Our<br />Global Presence</h2>
        <p>
          With offices in multiple countries, we provide seamless ERP, cloud computing, and automation solutions, 
          ensuring local support with a global impact.
        </p>
        <button className="contact-btn" onClick={() => navigate('/contact-us')}>
          Contact Us
        </button>
      </div>

      <div className="home-section7__map">
        <img src={mapImage} alt="World map with presence" />
      </div>
    </div>
  );
};

export default HomeSection7;
