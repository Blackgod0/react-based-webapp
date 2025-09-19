import React, { useState } from 'react';
import logo from '../../../assets/images/logo.png';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Navbar.scss';
import Dropdown from '../../common/Dropdown/Dropdown';
import { navbarData } from './navbarData'; // import your navbarData

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm py-0">
      <div className="container-fluid py-0">

        {/* Logo */}
        <a className="navbar-brand d-flex align-items-center" href="/">
          <img
            src={logo}
            alt="Logo"
            className="img-fluid"
            style={{ height: '8vh' }}

          />
        </a>

        {/* Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={handleToggle}
        >
          <span className="navbar-toggler-icon pe-3"></span>
        </button>

        {/* Collapsible Content */}
        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
          <div className="d-flex flex-column flex-lg-row w-100 justify-content-between align-items-start align-items-lg-center gap-3 mt-3 mt-lg-0">

            {/* Nav Links */}
            <ul className="navbar-nav  mb-0">
              <li className="nav-item">
                <a className="nav-link" href="/about">About us</a>
              </li>

              <li className="nav-item">
                <Dropdown title="Services" data={navbarData.services} />
              </li>

              <li className="nav-item">
               <a className="nav-link" href="/industry">Industries</a>
              </li>

              <li className="nav-item">
                <Dropdown title="Practices" data={navbarData.practices} />
              </li>
            </ul>

            {/* Contact Us Button */}
            <a
              href="/contact-us"
              className="btn btn-purple rounded-0 border-0 h-100 p-4"
            >
              CONTACT US
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
