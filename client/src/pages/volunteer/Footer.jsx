import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="text-light py-4" style={{ background: "linear-gradient(to right,rgb(12, 76, 144),rgb(13, 70, 132))" }}>
      <div className="container text-center">
        <h5 className="fw-bold mb-3">Smart Campus Recruitment</h5>
        <p className="mb-1">Connecting Talent with Opportunities</p>
        
        <div className="d-flex justify-content-center gap-3 mt-3">
          <a href="#" className="text-light fs-5" style={{ transition: "0.3s" }}>
            <FaFacebookF />
          </a>
          <a href="#" className="text-light fs-5" style={{ transition: "0.3s" }}>
            <FaTwitter />
          </a>
          <a href="#" className="text-light fs-5" style={{ transition: "0.3s" }}>
            <FaLinkedinIn />
          </a>
          <a href="#" className="text-light fs-5" style={{ transition: "0.3s" }}>
            <FaInstagram />
          </a>
        </div>

        <div className="mt-3">
          <a href="/about" className="text-light mx-2 text-decoration-none">About</a> |
          <a href="/contact" className="text-light mx-2 text-decoration-none">Contact</a> |
          <a href="/privacy-policy" className="text-light mx-2 text-decoration-none">Privacy Policy</a>
        </div>

        <p className="mt-3 mb-0">&copy; {new Date().getFullYear()} Smart Campus Recruitment. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
