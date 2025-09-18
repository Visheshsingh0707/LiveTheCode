import React from "react";

const Navbar = () => {
  return (
    <header>
      <nav>
        <ul>
          <li className="active"><a href="#">Home</a></li>
          <li><a href="#">Shop</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Contact</a></li>
          <li style={{ float: "right" }}><a href="#">Sign In</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
