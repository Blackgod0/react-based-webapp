import React from 'react';
import './styles/practice-section1.scss';
import bgImage from "../../assets/images/sales_force.png";
import './styles/practice-section1.scss'

const PracticeSection1 = () => {
  return (
    <div
      className="d-flex align-items-center justify-content-start text-white service-section"
      style={{
        backgroundImage: `url(${bgImage})`, // Update path as per your image
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
        height: '60vh',         // reduce overall section height
        minHeight: '350px'
      }}
    >
      {/* Overlay */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)', zIndex: 1 }}
      ></div>

      {/* Text Content */}
      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="row">
          <div className="col-12 col-md-10 col-lg-8 px-5">
            <h1 className="display-4 fw mb-4 heading">Our Practices</h1>
            <h4 className="mb-4 subheading">
              Powering Enterprises with Proven Methodologies
            </h4>
            <p className="lead content">
              At Glisten InfoTech, our practices are rooted in industry best practices and cutting-edge technologies. 
              We specialize in transforming business processes by integrating innovation, agile development, 
              and scalable architecture—ensuring every solution is future-proof and value-driven.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PracticeSection1;
