import merch1 from "./assets/Images/merch1.jpg";
import merch2 from "./assets/Images/merch2.jpg";
import merch3 from "./assets/Images/merch3.jpg";
import merch4 from "./assets/Images/merch4.jpg";
import merch5 from "./assets/Images/merch5.jpg";
import compass from "./assets/Images/navigate.png";
import { Link } from "react-scroll";
import React, { useState } from "react";

function Merch() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };
  return (
    <>
      <main className="merchSection" id="merch">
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
        <div className="merchTitle">
          <h1>Merch</h1>
        </div>

        <div className="merchWrapper">
          <div className="merch1">
            <img src={merch1} alt="" />
            <h1 className="merchPrice">₱ 0.00</h1>
            <button className="merchBtn">Buy</button>
          </div>
          <div className="merch2">
            <img src={merch2} alt="" />
            <h1 className="merchPrice">₱ 0.00</h1>
            <button className="merchBtn">Buy</button>
          </div>
          <div className="merch3">
            <img src={merch3} alt="" />
            <h1 className="merchPrice">₱ 0.00</h1>
            <button className="merchBtn">Buy</button>
          </div>
        </div>

        <div className="msgContainer">
          <h1>Get yours now!</h1>
        </div>
      </main>
    </>
  );
}

export default Merch;
