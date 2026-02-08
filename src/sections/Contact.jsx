import React from "react";
import { FaLinkedinIn, FaGithub, FaInstagram } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="contact-container" id="contact">
      <div className="contact-left">
        <h1>
          Get in <br /> touch<span>.</span>
        </h1>
      </div>

      <div className="contact-right">
        <div className="info-box">
          <h3> Address</h3>
          <p>Thoothukudi, Tamil Nadu, India</p>
        </div>

        <div className="info-box">
          <h3> Phone</h3>
          <p>+91 9489143018</p>
        </div>

        <div className="info-box">
          <h3> Mail</h3>
          <p>balavj927@gmail.com</p>
        </div>

        <div className="info-box">
          <h3> Follow Me</h3>

          <div className="social-icons">
            <a href="https://www.linkedin.com/in/balaji912" target="_blank" rel="noreferrer">
              <FaLinkedinIn />
            </a>
            <a href="https://github.com/balavj-927" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>
            <a href="https://www.instagram.com/bala_vjf/?hl=en" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
