import logo from "./assets/Images/nblogo.png";
import fb from "./assets/Images/fb.png";
import yt from "./assets/Images/youtube.png";
import ig from "./assets/Images/instagram.png";
import sp from "./assets/Images/spotify.png";
import compass from "./assets/Images/navigate.png";
import { Link } from "react-scroll";
import React, { useState } from "react";

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <>
      <main className="homeSection" id="home">
        <div className="logo">
          <img src={logo} alt="" />
        </div>
        <div className="sideText">
          <h1>we are the wasted ones</h1>
        </div>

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

        <div className="icons">
          <a
            href="https://www.facebook.com/nobodysburden2021/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={fb} alt="Facebook" />
          </a>
          <a
            href="https://www.youtube.com/@nobodysburden5037"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={yt} alt="YouTube" />
          </a>
          <a
            href="https://www.instagram.com/nobodysburden/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={ig} alt="Instagram" />
          </a>
          <a
            href="https://open.spotify.com/artist/1mlIdiAomqKPNakzW8T8gi"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={sp} alt="Spotify" />
          </a>
        </div>

        <div className="navLinks">
          <ul>
            <li>
              <Link to="bio" smooth={true} duration={1000}>
                biography
              </Link>
            </li>
            <li>
              <Link to="tracks" smooth={true} duration={1000}>
                tracks
              </Link>
            </li>
            <li>
              <Link to="tour" smooth={true} duration={1000}>
                tours
              </Link>
            </li>
            <li>
              <Link to="merch" smooth={true} duration={1000}>
                merch
              </Link>
            </li>
          </ul>
        </div>
      </main>
    </>
  );
}

export default Home;
