import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./contact-us-styles/contact-us-section2.scss";

const ContactUsSection2 = () => {
  return (
    <div className="contact-us-section2">
      <p className="contact-us-section2__heading">Contact Information</p>

      <div className="contact-us-section2__cards">
        {/* Phone Section */}
        <div className="contact-us-section2__card">
          <div className="contact-us-section2__icon-wrap">
            <i className="bi bi-telephone contact-us-section2__icon"></i>
          </div>
          <h4>Phone numbers</h4>
          <p><strong>General:</strong><br />Toll Free: 1-3400-489-488</p>
          <p><strong>Service assistance:</strong><br />Toll Free: 1-444-666-7426</p>
          <p><strong>Sales assistance:</strong><br />Toll Free: 1-444-666-7426</p>
          <hr className="contact-us-section2__divider--card" />
        </div>

        {/* Email Section */}
        <div className="contact-us-section2__card">
          <div className="contact-us-section2__icon-wrap">
            <i className="bi bi-envelope contact-us-section2__icon"></i>
          </div>
          <h4>Email</h4>
          <p><strong>General:</strong><br />info@glisteninfotech.com</p>
          <p><strong>Service assistance:</strong><br />support@glisteninfotech.com</p>
          <p><strong>Sales assistance:</strong><br />sales@glisteninfotech.com</p>
        </div>

        {/* Social Media */}
        <div className="contact-us-section2__card">
          <div className="contact-us-section2__icon-wrap">
            <i className="bi bi-chat-left-dots contact-us-section2__icon"></i>
          </div>
          <h4>Follow us</h4>
          <a href="#">Linkedin ↗</a><br />
          <a href="#">𝕏 ↗</a><br />
          <a href="#">Instagram ↗</a>
        </div>
      </div>

      <div className="contact-us-section2__locations">
        <div><strong>America</strong><br />Toll Free: 1-444-666-7426</div>
        <div><strong>India</strong><br />Toll Free: 1-444-666-7426</div>
        <div><strong>Dubai, UAE</strong><br />Toll Free: 1-444-666-7426</div>
      </div>
    </div>
  );
};

export default ContactUsSection2;
