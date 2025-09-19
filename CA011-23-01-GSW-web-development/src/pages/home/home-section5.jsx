import React from "react";
import './home-styles/home-section5.scss';
import sectionImage from '../../assets/images/home-section5-image.png'; // Replace with your actual image path

const HomeSection5 = () => {
  return (
    <div className="home-section5">
      <div className="home-section5__content">
        <p className="company-name">Glisten Infotech</p>
        <h2 className="section-title">Intelligent Solutions, Exceptional Experiences</h2>
        <p className="section-description">
          In today’s fast-evolving digital landscape, businesses must embrace intelligence and innovative technology
          to stay ahead and enhance customer experiences. Optimizing business operations is the key to finance
          transformation, allowing companies to outperform competitors with smarter insights and exceed customer
          expectations.
        </p>
        <p className="section-description">
          With data-driven strategies and automation, organizations gain real-time visibility, streamlined workflows,
          and improved decision-making. By leveraging cutting-edge solutions, businesses can unlock new levels of
          efficiency, agility, and performance, ensuring they stay ahead in a competitive market.
        </p>
      </div>

      <div className="home-section5__image">
        <img src={sectionImage} alt="Intelligent business solutions" />
      </div>
    </div>
  );
};

export default HomeSection5;
