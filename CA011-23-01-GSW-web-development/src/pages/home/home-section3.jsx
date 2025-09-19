import React from "react";
import './home-styles/home-section3.scss';
import sectionImage from '../../assets/images/home-section3-image.png'; // Replace with your actual image path

const HomeSection3 = () => {
  return (
    <div className="home-section3">
      <div className="home-section3__content">
        <h2>With 30+ years of expertise</h2>
        <p>
          As a trusted leader in ERP solutions, we are committed to delivering innovative, future-ready technology
          that transforms the way businesses operate. Our solutions are designed to streamline processes, enhance
          productivity, and provide real-time insights, enabling organizations to make informed decisions with
          confidence. By integrating advanced automation, cloud computing, and AI-driven analytics, we ensure
          seamless scalability and adaptability, allowing businesses to stay ahead in a rapidly evolving digital landscape.
        </p>

        <div className="home-section3__highlight">
          <div className="highlight-item">
            <h4 className="highlight-title experience">Experience</h4>
            <p>Decades of expertise in ERP, cloud, and automation, empowering businesses with smarter solutions.</p>
          </div>
          <div className="highlight-item">
            <h4 className="highlight-title innovation">Innovation</h4>
            <p>Leveraging the latest technology to drive efficiency, scalability, and digital transformation.</p>
          </div>
          <div className="highlight-item">
            <h4 className="highlight-title excellence">Excellence</h4>
            <p>Delivering top-tier solutions with precision, reliability, and a customer-first approach.</p>
          </div>
        </div>
      </div>

      <div className="home-section3__image">
        <img src={sectionImage} alt="Business collaboration" />
      </div>
    </div>
  );
};

export default HomeSection3;
