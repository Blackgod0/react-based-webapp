import React from 'react';
import logo from '../../../assets/images/white_logo.png';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './Footer.scss'
import { Link } from 'react-router-dom';
const services = [
  {
    title: "Cloud Computing",
    slug: "cloud-computing",
  },
  {
    title: "Oracle EBS and Fusion Cloud",
    slug: "oracle-ebs-fusion",
  },
  {
    title: "SAP Implementation and Support",
    slug: "sap-implementation",
  },
  {
    title: "Sales Force",
    slug: "salesforce",
  },
  {
    title: "ERP Process Re-Engineering",
    slug: "erp-reengineering",
  },
  {
    title: "Financial Management",
    slug: "financial-management",
  },
  {
    title: "Planning (Hyperion)",
    slug: "hyperion-planning",
  },
  {
    title: "Integrations with EBS and Fusion",
    slug: "erp-integration",
  },
  {
    title: "Other Systems / Devices / Mobile Applications",
    slug: "custom-enterprise-apps",
  }
];
const Footer = () => {
  return (
    <footer className="bg-dark-custom text-white pt-5 pb-4">
      <div className="container">
        {/* Row 1: Main Links */}
        <div className="row gy-4">
          {/* Column 1: Logo */}
          <div className="col-12 col-md-6 col-lg-3 text-md-start text-center">
            <img src={logo} alt="Glisten Infotech Logo" className="img-fluid mb-2" style={{ maxWidth: '120px' }} />
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-6 col-md-6 col-lg-3">
  <h6 className="fw-bold mb-3 text-uppercase">Quick Links</h6>
  <ul className="list-unstyled">
    {[
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      { name: "Services", path: "/services/cloud-computing" },
      { name: "Industries", path: "/industry" },
      { name: "Practices", path: "/practices/cloud-computing" }
    ].map((link, i) => (
      <li key={i} className="mb-2">
        <Link to={link.path} className="text-white text-decoration-none">
          {link.name}
        </Link>
      </li>
    ))}
  </ul>
</div>


          {/* Column 3: Industries */}
          <div className="col-6 col-md-6 col-lg-3">
            <h6 className="fw-bold mb-3 text-uppercase">Industries</h6>
            <ul className="list-unstyled">
            {["Food", "Automotive", "Logistics", "Construction", "Oil and gas", "Retail", "Banking", "Travel", "Hospitality"].map((item, i) => (
  <li key={i} className="mb-2">
    <Link
      to="/industry"
      className="text-white text-decoration-none"
    >
      {item}
    </Link>
  </li>
))}

            </ul>
          </div>

          {/* Column 4: Services */}
          <div className="col-12 col-md-6 col-lg-3">
  <h6 className="fw-bold mb-3 text-uppercase">Services</h6>
  <ul className="list-unstyled">
    {services.map((service, i) => (
      <li key={i} className="mb-2">
        <Link
          to={`/services/${service.slug}`}
          className="text-white text-decoration-none"
        >
          {service.title}
        </Link>
      </li>
    ))}
  </ul>
</div>

        </div>

        <hr className="border-top border-light opacity-50 mt-5 mb-2" />

        {/* Row 2: Privacy / Terms / Contact */}
        <div className="row pt-4">
          <div className="col-12 col-md-6 col-lg-3"></div>
          <div className="col-6 col-md-6 col-lg-3">
            <p className="mb-2">
              <a href="#" className="text-white text-decoration-none">Privacy</a>
            </p>
          </div>
          <div className="col-6 col-md-6 col-lg-3">
            <p className="mb-2">
              <a href="#" className="text-white text-decoration-none">Terms of use</a>
            </p>
          </div>
          <div className="col-12 col-md-6 col-lg-3">
            <p className="mb-2">
              <a href="#" className="text-white text-decoration-none">Contact us</a>
            </p>
          </div>
        </div>

        {/* Row 3: Social Icons + Copyright */}
        <div className="row pt-4">
          <div className="col-12 col-md-6 col-lg-3"></div>
          <div className="col-6 col-md-6 col-lg-3"></div>
          <div className="col-6 col-md-6 col-lg-3"></div>
          <div className="col-12 col-md-6 col-lg-3">
            <div className="d-flex gap-3 mb-3">
              <a href="#" className="text-white"><i className="bi bi-facebook fs-5"></i></a>
              <a href="#" className="text-white"><i className="bi bi-instagram fs-5"></i></a>
              <a href="#" className="text-white"><i className="bi bi-x fs-5"></i></a>
              <a href="#" className="text-white"><i className="bi bi-youtube fs-5"></i></a>
            </div>
            <small className="text-white d-block pt-3">&copy; 2025 Glisten Infotech – All Rights Reserved.</small>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
