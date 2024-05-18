import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import HomeButton from "../components/HomeButton";

export default function Final() {
  const navigate = useNavigate();

  const videoRef = useRef(null);

  const [videoToPlay, setVideoToPlay] = useState(null);

  const playVideo = (fileName) => {
    setTimeout(() => {
      setVideoToPlay(fileName);
    }, 500);
  };

  const goTo = (url = -1) => navigate(url);

  const backButton = () => {
    setTimeout(() => {
      videoToPlay ? setVideoToPlay(null) : goTo();
    }, 500);
  };

  useEffect(() => {
    if (videoToPlay) videoRef.current.play();
  }, [videoToPlay]);

  useEffect(() => {
    document.getElementById("body").className = "home page3";
  }, []);

  return (
    <div
      style={{
        position: "relative",
      }}
    >
      {!!videoToPlay && (
        <video
          ref={videoRef}
          style={{
            width: "100vw",
            height: "100vh",
            position: "fixed",
            left: 0,
            top: 0,
            objectFit: "cover",
          }}
          controls
        >
          <source
            src={`${process.env.PUBLIC_URL}/videos/${1.1}.mp4`}
            type="video/mp4"
          />
        </video>
      )}
      <div className="text-center pt-5">
        <img
          src={`${process.env.PUBLIC_URL}/images/connect-with-google.png`}
          alt=""
          width="500px"
        />
      </div>

      <div className="container">
        <div className="servicesSec">
          <div className="servicesItems">
            <div
              className="btn"
              onClick={() => playVideo("1.1")}
              style={{ cursor: "pointer" }}
            >
              <img src={`${process.env.PUBLIC_URL}/images/item-1.png`} alt="" />
            </div>
            <h4>Koei Techmo </h4>
          </div>
          <div className="servicesItems">
            <div>
              <img src={`${process.env.PUBLIC_URL}/images/item-2.png`} alt="" />
            </div>
            <h4>Shanghai Enjoy Information Technology</h4>
          </div>
          <div className="servicesItems">
            <div>
              <img src={`${process.env.PUBLIC_URL}/images/item-3.png`} alt="" />
            </div>
            <h4>MetaJoy</h4>
          </div>
        </div>
      </div>
      <footer className="footer">
        <button className="btn" onClick={backButton}>
          <img src={`${process.env.PUBLIC_URL}/images/Back.png`} alt="" />
        </button>
        <HomeButton />
      </footer>
    </div>
  );
}
