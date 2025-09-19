import React, { useState } from "react";
import "./contact-us-styles/contact-us-section4.scss";

const locationUrls = {
  america: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3153.1711756583926!2d-122.3969!3d37.7897!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ3JzIyLjkiTiAxMjLCsDIzJzQ4LjgiVw!5e0!3m2!1sen!2sus!4v1713347200000!5m2!1sen!2sus",
  india: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.173611802105!2d77.02403667584088!3d11.10043535313214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8ee31c6cfabaf%3A0xdd51d00830a0e45!2sSNS%20College%20of%20Technology%20-%20Best%20Engineering%20Colleges%20in%20Tamilnadu!5e0!3m2!1sen!2sin!4v1756358841038!5m2!1sen!2sin",
  dubai: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d28946.87526794212!2d55.38718!3d25.11985!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDA3JzExLjkiTiA1NcKwMjMnMTMuOCJF!5e0!3m2!1sen!2sae!4v1713347200002!5m2!1sen!2sae"
};

const ContactUsSection4 = () => {
  const [selected, setSelected] = useState("america");

  return (
    <div className="contact-us-section4">
      <p className="contact-us-section4__title">Address Information</p>

      <div className="contact-us-section4__wrapper">
        <div className="contact-us-section4__left">

          {/* America Block */}
          <div
            className={`contact-us-section4__block ${selected === "america" ? "active" : ""}`}
            onClick={() => setSelected("america")}
          >
            <h3 className={`contact-us-section4__country ${selected === "america" ? "active" : ""}`}>America</h3>
            <p><strong>Glisten Infotech LLC</strong></p>
            <p>1234 Innovation Drive, Suite 500</p>
            <p>San Francisco, CA 94105, USA</p>
          </div>

          <div className="contact-us-section4__divider" />

          {/* India Block */}
          <div
            className={`contact-us-section4__block ${selected === "india" ? "active" : ""}`}
            onClick={() => setSelected("india")}
          >
            <h3 className={`contact-us-section4__country ${selected === "india" ? "active" : ""}`}>India</h3>
            <p><strong>Glisten Infotech Pvt. Ltd.</strong></p>
            <p>Plot No. 45, Tech Park Road</p>
            <p>Bengaluru, Karnataka 560103, India</p>
          </div>

          <div className="contact-us-section4__divider" />

          {/* Dubai Block */}
          <div
            className={`contact-us-section4__block ${selected === "dubai" ? "active" : ""}`}
            onClick={() => setSelected("dubai")}
          >
            <h3 className={`contact-us-section4__country ${selected === "dubai" ? "active" : ""}`}>Dubai, UAE</h3>
            <p><strong>Glisten Infotech FZ-LLC</strong></p>
            <p>Office 210, Silicon Oasis</p>
            <p>Dubai, United Arab Emirates</p>
          </div>
        </div>

        <div className="contact-us-section4__right">
          <iframe
            title="Google Map"
            src={locationUrls[selected]}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactUsSection4;
