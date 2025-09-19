import React from 'react';
import './styles/service-section1.scss'
const ServiceSection1 = ({ service }) => {
  return (
    <div
      className="d-flex align-items-center justify-content-start text-white service-section"
      style={{
        backgroundImage: `url(${service.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
        height: '60vh',         // reduce overall section height
        minHeight: '350px'      // ensure it's not too small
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
            <h1 className="display-4 fw mb-4 heading">{service.main_title}</h1>
            <h4 className="mb-4 subheading">{service.shortDescription}</h4>
            {service.content && <p className="lead content">{service.content}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceSection1;
