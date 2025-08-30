import singer from "./assets/Images/singer.jpg";
import singer2 from "./assets/Images/singer2.jpg";
import drummer from "./assets/Images/drummer2.jpg";
import compass from "./assets/Images/navigate.png";
import { Link } from "react-scroll";
import React, { useState } from "react";

function Bio() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };
  return (
    <>
      <main className="bioSection" id="bio">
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
        <div className="bioWrapper">
          <h1 className="bioTitle">
            <span>bio</span>graphy
          </h1>
          <div className="imgWrapper">
            <img src={singer} alt="" />
            <img src={singer2} alt="" />
          </div>
          <div className="imgWrapper2">
            <img src={drummer} alt="" />
          </div>
          <div className="dialogue">
            <h1 className="bioh1">- Nobody's Burden : The Story </h1>
            <p className="bioP">
              Nobody’s Burden is a Filipino metal band forged in the underground
              scene, born from a shared hunger for heavy riffs, raw emotion, and
              unfiltered self-expression. Emerging from small jam sessions and
              late-night practices, the band quickly carved out their sound — a
              mix of bone-crushing breakdowns, sharp guitar work, and guttural
              vocals that echo the frustrations and resilience of everyday life.
              Carrying the name Nobody’s Burden as a statement of defiance, the
              band refuses to be weighed down by labels or expectations.
              Instead, they channel their struggles, personal battles, and
              social realities into their music, turning pain into power and
              chaos into catharsis. Though not yet mainstream, the band has
              built its presence through local gigs, intimate venues, and the
              unwavering support of fellow metalheads in the community.
              <br />
              <br /> Every performance is a storm — fueled by intensity, unity,
              and a passion that transcends the stage. For Nobody’s Burden,
              music isn’t about fame. It’s about brotherhood, honesty, and
              keeping the fire of Filipino metal alive. Their story is still
              being written, and each song they release is a new chapter in
              their fight to be heard.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}

export default Bio;
