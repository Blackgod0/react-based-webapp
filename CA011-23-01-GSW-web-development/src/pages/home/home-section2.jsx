import React, { useState } from "react";
import './home-styles/home-section2.scss';
import FeatureCard from "../../components/common/feature-card/feature-card";
import { BsCloud, BsGraphUp, BsDisplay, BsShieldShaded } from "react-icons/bs";

const cardData = [
  {
    Icon: BsCloud,
    title: "Cloud Computing",
    description: "Scalable, secure, and efficient cloud solutions to streamline business operations."
  },
  {
    Icon: BsGraphUp,
    title: "Financial Management",
    description: "Smart financial solutions to optimize planning, budgeting, and decision-making."
  },
  {
    Icon: BsDisplay,
    title: "ERP Solutions",
    description: "End-to-end ERP implementation and support for seamless process automation."
  },
  {
    Icon: BsShieldShaded,
    title: "Industrial Automation",
    description: "Integrating cutting-edge automation with ERP for smarter, more efficient industries."
  }
];

const HomeSection2 = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <div className="home-section2">
      <div className="row">
        <div className="heading">
          <p>Our Services</p>
        </div>
        <div className="sub-content">
          <p>We provide ERP solutions, cloud computing, and automation services to optimize business operations.</p>
        </div>
      </div>

      <div className="feature-cards">
        {cardData.map((card, index) => (
          <FeatureCard
            key={index}
            Icon={card.Icon}
            title={card.title}
            description={card.description}
            selected={selectedIndex === index}
            onClick={() => setSelectedIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default HomeSection2;
