import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-row">
        <div className="footer-links">
          <h2 style={{ padding: "0 150px" }}>About Us</h2>
          <p style={{ padding: "0 150px", textAlign: "left" }}>
            Lorem Ipsum is simply dummy text of the .
          </p>
        </div>
        <div className="footer-links footer-two">
          <a href="#">Home</a>
          <a href="#">Shop</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
          <a href="#">Sign In</a>
        </div>
        <div className="footer-links footer-three">
          <a href="#"><i className="fa-brands fa-square-facebook"></i></a>
          <a href="#"><i className="fa-brands fa-square-instagram"></i></a>
          <a href="#"><i className="fa-brands fa-square-twitter"></i></a>
          <a href="#"><i className="fa-brands fa-square-youtube"></i></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
