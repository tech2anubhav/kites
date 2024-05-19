import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { mouseClick } from "../assets/audio";

export default function Home() {
  const navigate = useNavigate();

  const audioRef = useRef(null);

  const goToNext = async (e) => {
    e.preventDefault();
    audioRef.current.play();
    setTimeout(() => navigate("/selection"), 500);
  };

  useEffect(() => {
    document.getElementById("body").className = "home";
  }, []);

  return (
    <div className="homeContainer">
      <audio
        id="audio"
        onEnded={() => navigate("age-selector")}
        ref={audioRef}
        src={mouseClick}
      />
      <div className="text-center">
        <img
          src={`${process.env.PUBLIC_URL}/images/connect-with-google.png`}
          alt=""
          width="500px"
        />
      </div>
      <div className="text-center mt-4">
        <div className="btn" onClick={goToNext}>
          <img src={`${process.env.PUBLIC_URL}/images/start-btn.png`} alt="" />
        </div>
      </div>
    </div>
  );
}
