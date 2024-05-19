import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import HomeButton from "../components/HomeButton";
import { selectionButtonsFixture } from "../utilities/fixtures";
import { mouseClick } from "../assets/audio";

export default function Selection() {
  const navigate = useNavigate();

  const audioRef = useRef(null);

  const [selectedBrand, selectBrand] = useState(null);

  const backButton = () => {
    audioRef.current.play();
    setTimeout(() => {
      navigate(-1);
    }, 500);
  };

  const goToNext = async (key, brand) => {
    selectBrand(key);
    audioRef.current.play();
    setTimeout(() => navigate(`/final/${brand}`), 500);
  };

  useEffect(() => {
    document.getElementById("body").className = "home page2";
  }, []);

  return (
    <div>
      <audio id="audio" ref={audioRef} src={mouseClick} />
      <div className="text-center pt-5">
        <img
          src={`${process.env.PUBLIC_URL}/images/connect-with-google.png`}
          alt=""
          width="500px"
        />
      </div>

      <div className="container">
        <div className="servicesSec">
          {selectionButtonsFixture.map(
            ({ image1, image2, text: { brand, color, txt } }, key) => (
              <div className="servicesItems" key={key}>
                <div
                  className="btn"
                  onClick={() => goToNext(key, brand.toLocaleLowerCase())}
                >
                  <img src={selectedBrand === key ? image2 : image1} alt="" />
                </div>
                <h4>
                  <span style={{ color }}>{brand}</span> {txt}
                </h4>
              </div>
            )
          )}
        </div>
      </div>
      <footer className="footer">
        <button className="btn" onClick={backButton}>
          <img src={`${process.env.PUBLIC_URL}/images/Back.png`} alt="" />
        </button>
        <HomeButton ref={audioRef} />
      </footer>
    </div>
  );
}
