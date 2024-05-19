import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AOS from "aos";
import HomeButton from "../components/HomeButton";
import { videoButtonsFixture } from "../utilities/fixtures";
import { mouseClick } from "../assets/audio";

export default function Final() {
  const navigate = useNavigate();

  const { brand } = useParams();

  const audioRef = useRef(null);
  const videoRef = useRef(null);

  const [videoToPlay, setVideoToPlay] = useState(null);

  const playVideo = (fileName) => {
    audioRef.current.play();
    setTimeout(() => {
      setVideoToPlay(fileName);
    }, 500);
  };

  const goTo = (url = -1) => navigate(url);

  const backButton = () => {
    audioRef.current.play();
    setTimeout(() => {
      videoToPlay !== null ? setVideoToPlay(null) : goTo();
    }, 500);
  };

  useEffect(() => {
    if (videoToPlay) videoRef.current.play();
  }, [videoToPlay]);

  useEffect(() => {
    document.getElementById("body").className = `home page3 ${brand}`;
    AOS.init();
  }, [brand]);

  return (
    <div
      style={{
        position: "relative",
      }}
    >
      <audio id="audio" ref={audioRef} src={mouseClick} />
      {videoToPlay !== null && (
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
          autoPlay={true}
          controls={false}
          onEnded={() => setVideoToPlay(null)}
        >
          <source
            src={`${process.env.PUBLIC_URL}/videos/${brand}/${videoToPlay}.mp4`}
            type="video/mp4"
          />
        </video>
      )}
      <div
        className="text-center pt-5"
        // data-aos={"fade-down"}
        // data-aos-delay={400}
      >
        <img
          src={`${process.env.PUBLIC_URL}/images/connect-with-google.png`}
          alt=""
          width="500px"
        />
      </div>

      <div className="container">
        {videoToPlay === null && (
          <div className="servicesSec">
            {videoButtonsFixture[brand].map(({ txt, delay, moveTo }, key) => (
              <div
                className="servicesItems"
                key={key}
                data-aos={moveTo}
                data-aos-delay={delay}
              >
                <div
                  className="btn"
                  onClick={() => playVideo(key)}
                  key={key}
                  style={{ cursor: "pointer" }}
                >
                  <img
                    src={`${process.env.PUBLIC_URL}/images/${brand}/item-${
                      key + 1
                    }.png`}
                    alt=""
                  />
                </div>
                <h4>{txt}</h4>
              </div>
            ))}
          </div>
        )}
      </div>
      <footer className="footer">
        <button className="btn" onClick={backButton}>
          <img
            src={`${process.env.PUBLIC_URL}/images/${brand}/Back.png`}
            alt=""
          />
        </button>
        <HomeButton brand={brand} ref={audioRef} />
      </footer>
    </div>
  );
}
