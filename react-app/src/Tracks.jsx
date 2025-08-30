import logo from "./assets/Images/nblogo.png";
import track1 from "./assets/Images/track1.jpg";
import track2 from "./assets/Images/track2.jpg";
import track3 from "./assets/Images/track3.jpg";
import track4 from "./assets/Images/track4.jpg";
import compass from "./assets/Images/navigate.png";
import { Link } from "react-scroll";
import React, { useState } from "react";

function Tracks() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };
  return (
    <>
      <main className="trackSection" id="tracks">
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

        <div className="trackTitle">
          <h1>
            recent
            <span className="spanTitle">
              <span className="underScore">-</span>tracks
            </span>
          </h1>
        </div>
        <div className="tracksWrapper">
          <div className="box1">
            <a
              href="https://www.youtube.com/watch?v=-1lTxv8ljVs"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={track1} alt="" />
              <h1>Existence</h1>
            </a>
          </div>
          <div className="box2">
            <a
              href="https://www.youtube.com/watch?v=7KEa0RBlMZo"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={track4} alt="" />
              <h1>Blind</h1>
            </a>
          </div>
          <div className="box3">
            <a
              href="https://www.youtube.com/watch?v=2piOKk_eaAc"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={track3} alt="" />
              <h1>Counting Days</h1>
            </a>
          </div>
          <div className="box4">
            <a
              href="https://www.youtube.com/watch?v=n8VvJSth3ns"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={track2} alt="" />
              <h1>Duality</h1>
            </a>
          </div>
        </div>
      </main>
    </>
  );
}

export default Tracks;
