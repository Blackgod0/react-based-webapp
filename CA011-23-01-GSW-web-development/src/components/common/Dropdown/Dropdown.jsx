import React, { useState, useRef, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Dropdown.scss';
import { useNavigate } from 'react-router-dom';

const Dropdown = ({ title, data }) => {
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const baseRoute = `/${title.toLowerCase()}`;

  return (
    <div className="position-relative d-inline-block" ref={dropdownRef}>
      <button
        className="nav-link dropdown-toggle btn btn-link text-dark"
        onClick={() => setOpen(!open)}
      >
        {title}
      </button>

      {open && (
        <div className="dropdown-menu show shadow-lg p-4 border-0 rounded-0 w-100" style={{ zIndex: 1050 }}>
          <div className="container-fluid">
            <div className="row">
              {/* Column 1: List */}
              <div className="col-12 col-md-4 border-end">
                <ul className="list-unstyled mb-0">
                  {data.map((item, index) => (
                    <li key={index}>
                      <span
                        role="button"
                        style={{ cursor: 'pointer' }}
                        className={`d-block py-2 px-2 fw-semibold text-decoration-none ${
                          selected === index ? 'bg-light text-dark' : 'text-muted'
                        }`}
                        onClick={() => setSelected(index)}
                        onMouseEnter={() => setSelected(index)}
                      >
                        {item.title}
                      </span>

                      {/* Mobile View */}
                      {selected === index && (
                        <div
                          className="d-md-none mt-3 ms-2"
                          style={{ cursor: 'pointer' }}
                          onClick={() => {
                            const slug = item.slug;
                            if (slug) {
                              navigate(`${baseRoute}/${slug}`);
                              setOpen(false);
                            }
                          }}
                        >
                          <h6 className="fw-bold mb-2 sub-heading">
                            {item.title} <span className="ms-1">→</span>
                          </h6>
                          <p className="text-muted small mb-3">{item.description}</p>

                          {item.subServices && (
                            <div className="row row-cols-1 g-2">
                              {item.subServices.map((sub, subIndex) => (
                                <div key={subIndex} className="col">
                                  <h6 className="fw-semibold small mb-1">{sub.title}</h6>
                                  <p className="text-muted small mb-0">{sub.description}</p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 2: Details (Desktop Only) */}
              <div
                className="col-12 col-md-8 pe-md-4 pt-3 pt-md-0 d-none d-md-block"
                onClick={() => {
                  const slug = data[selected].slug;
                  if (slug) {
                    navigate(`${baseRoute}/${slug}`);
                    setOpen(false);
                  }
                }}
                style={{ cursor: 'pointer' }}
              >
                <h6 className="fw-bold mb-3 sub-heading">
                  {data[selected].title} <span className="ms-1 fs-5">→</span>
                </h6>
                <p className="text-muted small mb-3">{data[selected].description}</p>

                {data[selected].subServices && (
                  <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3 pt-4">
                    {data[selected].subServices.map((sub, index) => (
                      <div key={index} className="col">
                        <h6 className="fw-semibold small mb-1">{sub.title}</h6>
                        <p className="text-muted small mb-0">{sub.description}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dropdown;
