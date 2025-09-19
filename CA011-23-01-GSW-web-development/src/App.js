import React, { useEffect, useRef, useState } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/specific/Header/Header';
import Navbar from './components/specific/Navbar/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

import HomePage from './pages/home/home';
import About from './pages/About-us/About';
import Industries from './pages/InudustriesPage/Industries';
import ContactPage from './pages/contact-us/contact-us-main-page';
import Service from './pages/ServicePage/Service';
import Practices from './pages/practices/practices';
import Loader from './pages/loader/loader';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay (can be replaced with real data fetch)
    const timer = setTimeout(() => setLoading(false), 1500); // 1.5 seconds
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      {loading ? (
        <Loader />
      ) : (
        <>
          <Header />
          <Navbar />
          <MainLayout />
        </>
      )}
    </Router>
  );
}

const MainLayout = () => {
  const location = useLocation();
  const mainContentRef = useRef(null);

  useEffect(() => {
    if (mainContentRef.current) {
      mainContentRef.current.scrollTop = 0;
    }
  }, [location.pathname]);

  return (
    <div ref={mainContentRef} className="main-content-scroll-wrapper">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/industry" element={<Industries />} />
        <Route path="/contact-us" element={<ContactPage />} />
        <Route path="/services/:slug" element={<Service />} />
        <Route path="/practices/:slug" element={<Practices />} />
      </Routes>
    </div>
  );
};

export default App;
