import React from 'react';
import "bootstrap/dist/css/bootstrap.min.css";
import 'bootstrap-icons/font/bootstrap-icons.css';
import './CardComponent.scss';

const CardComponent = ({ iconClass, title, description }) => {
  return (
    <div className="col-md-3 mb-4">
      <div className="card h-100 text-center border-0 hover-dark transition">
        <div className="card-body py-5">
          <i className={`bi ${iconClass} fs-1 mb-3`}></i>
          <h5 className="card-title fw-bold">{title}</h5>
          <p className="card-text text-muted">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default CardComponent;
