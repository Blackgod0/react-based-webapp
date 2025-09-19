import React from 'react';
import newImage from "../../assets/images/contatctsection-image1.png";
import './styles/service-section2.scss'
const ServiceSection2 = () => {
  return (
    <div
      className="d-flex align-items-center justify-content-start text-white service-section2"
      style={{
        backgroundImage: `url(${newImage})`,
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
            <h1 className="display-4 fw mb-4">Oracle EBS and Fusion Cloud</h1>
            <p className="lead">
              Seamless implementation and reliable support for your Oracle ERP ecosystem
              At Glisten InfoTech, we enable organizations to unlock the full potential of Oracle EBS and Fusion Cloud with expert-led implementations and continuous support tailored to their business goals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceSection2;
