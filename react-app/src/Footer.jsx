import logo from "./assets/Images/nblogo.png";
import { Link } from "react-scroll";
import React, { useState } from "react";
import compass from "./assets/Images/navigate.png";

function Footer() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };
  return (
    <>
      <footer>
        <div className="compass" onClick={toggleMenu}>
          <img src={compass} alt="Compass" />
        </div>

        <div className={`off-screen-menu ${menuOpen ? "show" : ""}`}>
          <ul className="offUl">
            <li className="offLi">
              <Link
                to="bio"
                smooth={true}
                duration={1000}
                onClick={() => setMenuOpen(false)}
              >
                biography
              </Link>
            </li>
            <li className="offLi">
              <Link
                to="tracks"
                smooth={true}
                duration={1000}
                onClick={() => setMenuOpen(false)}
              >
                tracks
              </Link>
            </li>
            <li className="offLi">
              <Link
                to="tour"
                smooth={true}
                duration={1000}
                onClick={() => setMenuOpen(false)}
              >
                tours
              </Link>
            </li>
            <li className="offLi">
              <Link
                to="merch"
                smooth={true}
                duration={1000}
                onClick={() => setMenuOpen(false)}
              >
                merch
              </Link>
            </li>
          </ul>
        </div>
        <Link to="home" smooth={true} duration={1000}>
          <img src={logo} alt="" />
        </Link>

        <p>© 2025 Nobody's Burden. All rights reserved.</p>
        <h1 className="h1">we are</h1>
        <h1 className="h2">the</h1>
        <h1 className="h3">wasted ones</h1>
      </footer>
    </>
  );
}

export default Footer;
