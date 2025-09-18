import React from "react";
import "./style.css";
import Navbar from "./components/Navbar.js";
import Hero from "./components/Hero";
import ParallaxOne from "./components/ParallaxOne";
import ParallaxTwo from "./components/ParallaxTwo";
import ParallaxThree from "./components/ParallaxThree";
import Footer from "./components/Footer";
import "@fortawesome/fontawesome-free/css/all.min.css";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <div className="info-text section-plr">
        <h2>Electric Motorcycle Saving Calculator</h2>
        <p>Lorem Lorem Ipsum</p>
      </div>
      <ParallaxOne />
      <div className="para section-plr">
        <p>Modern and evolution.</p>
        <hr />
        <p>
          Electric motorcycles first-hand. Visit our store to test ride "Bolt"
          and be part of the technology revolution.
        </p>
      </div>
      <ParallaxTwo />
      <div className="para section-plr">
        <p>Modern revolution.</p>
      </div>
      <ParallaxThree />
      <div className="info-text section-plr">
        <h2>Electric Motorcycle Saving Calculator</h2>
        <p>Lorem type specimen book.</p>
      </div>
      <Footer />
    </>
  );
}

export default App;

