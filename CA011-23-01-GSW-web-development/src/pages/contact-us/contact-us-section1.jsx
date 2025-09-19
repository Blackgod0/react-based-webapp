import React from "react";
import './contact-us-styles/contact-us-section1.scss';
import bgImage from "../../assets/images/background_image.png"; // Import the background image
import newImage from "../../assets/images/contatctsection-image1.png"; // Import the new image

const ContactUsSection1 = () => {
  return (
    <div className="contact-us-section1">
      <div
        className="contact-us-background"
        style={{
          backgroundImage: `url(${bgImage})`, // Set the background image dynamically
        }}
      >
        <div className="row text-container">
          <p className="heading">Contact Us</p>
          <p className="sub-heading">
            Get in touch with us for expert ERP, cloud computing, and automation solutions tailored to your business needs.
          </p>
        </div>
        
        {/* Image container will be placed below the text */}
        <div className="image-container">
          <img src={newImage} alt="Our Solutions" />
        </div>
      </div>
    </div>
  );
};

export default ContactUsSection1;
