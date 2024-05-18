import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const goToNext = () => setTimeout(() => navigate("/selection"), 500);

  useEffect(() => {
    document.getElementById("body").className = "home";
  }, []);

  return (
    <div className="homeContainer">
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
