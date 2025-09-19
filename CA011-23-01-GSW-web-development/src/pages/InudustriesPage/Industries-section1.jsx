import React from 'react';
import newImage from "../../assets/images/industry_section1.jpg";
import './style/industries-section1.scss'

const IndustriesSection1 = () => {
  return (
    <div
      className="industries-section1"
      style={{
        backgroundImage: `url(${newImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '60vh',
        position: 'relative',
      }}
    >
      {/* Overlay */}
      <div className="overlay"></div>

      {/* Text Content */}
      <div className="container content-container">
        <div className="row">
          <div className="col-12 col-md-10 col-lg-8 px-5">
            <h1 className="display-4 fw mb-4 heading">Industries</h1>
            <p className="lead content">
              We draw on our deep industry knowledge and experience to help you identify
              heart-of-business issues, and deliver end-to-end business transformation specific
              to the needs and opportunities of your industry.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndustriesSection1;
