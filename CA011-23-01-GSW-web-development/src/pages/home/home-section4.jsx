import React from "react";
import './home-styles/home-section4.scss';
import sectionImage from '../../assets/images/home-section4-image.png'; // Replace with your actual image path

const HomeSection4 = () => {
  return (
    <div className="home-section4">
     <div className="home-section4__bottom-strip">
        <div className="home-section4__bottom-strip-left"></div>
        <div className="home-section4__bottom-strip-right"></div>
      </div>
      <div className="home-section4__image">
        <img src={sectionImage} alt="Innovation at work" />
      </div>

      <div className="home-section4__content">
        <p className="company-name">Glisten Infotech</p>
        <h2 className="section-title">Innovation That Drives Growth</h2>
        <p className="section-description">
          We go beyond offering mere solutions—we build future-ready systems that grow alongside your business.
          Our deep expertise in ERP, cloud computing, and automation allows us to design and implement systems
          that not only address your current needs but also anticipate future challenges. By integrating scalable
          and intelligent technologies, we ensure that your operations remain seamless and efficient, adapting
          effortlessly to market shifts and business expansion.
        </p>
        <p className="section-description">
          Whether it’s optimizing workflows, streamlining resource management, or enhancing operational agility,
          our approach is rooted in innovation and long-term sustainability. With a strong foundation in
          cloud-driven infrastructure and intelligent automation, we empower businesses to scale without limits,
          unlocking new possibilities at every stage of their journey.
        </p>
      </div>
    </div>
  );
};

export default HomeSection4;
