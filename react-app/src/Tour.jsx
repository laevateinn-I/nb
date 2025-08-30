import banner1 from "./assets/Images/tour1.jpg";
import banner2 from "./assets/Images/tour2.jpg";
import banner3 from "./assets/Images/tour3.jpg";
import banner4 from "./assets/Images/tour4.jpg";
import banner5 from "./assets/Images/tour5.jpg";
import banner6 from "./assets/Images/tour6.jpg";
import compass from "./assets/Images/navigate.png";
import { Link } from "react-scroll";
import React, { useState } from "react";

function Tour() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };
  return (
    <>
      <main className="tourSection" id="tour">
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

        <div className="tourTitle">
          <h1>tour</h1>
        </div>

        <div className="tourWrapper">
          <div className="tourBanner1">
            <img src={banner1} alt="" />
          </div>
          <div className="tourBanner2">
            <img src={banner2} alt="" />
          </div>
          <div className="tourBanner3">
            <img src={banner5} alt="" />
          </div>
          <div className="tourBanner4">
            <img src={banner4} alt="" />
          </div>
          <div className="tourBanner5">
            <img src={banner3} alt="" />
          </div>
          <div className="tourBanner6">
            <img src={banner6} alt="" />
          </div>
        </div>
      </main>
    </>
  );
}

export default Tour;
