import React from 'react';
import bgabout from "../../assets/images/about.png";
import './styles/About-section1.scss';

const AboutSection1 = () => {
  return (
    <div
      className="d-flex align-items-center justify-content-start text-white about-section1"
      style={{
        backgroundImage: `url(${bgabout})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '60vh',
        position: 'relative',
      }}
    >
      {/* Overlay */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', zIndex: 1 }}
      ></div>

      {/* Text Content */}
      <div
        className="container position-relative"
        style={{ zIndex: 2 }}
      >
        <div className="row">
          <div className="col-12 col-md-10 col-lg-8 px-5">
            <h1 className="display-4 fw mb-4 heading" style={{ fontSize: "3rem" }}>
              About-us
            </h1>
            <h4 className="mb-4 subheading">Enterprise Technology and Performance</h4>
            <p className="lead content">
              Unlock long-term value from your ERP investments with Glisten InfoTech’s proven expertise, industry insight, and customer-centric approach.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection1;
