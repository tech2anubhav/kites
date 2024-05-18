import React from "react";
import { useNavigate } from "react-router-dom";

export default function HomeButton() {
  const navigate = useNavigate();

  const goToHome = () => {
    setTimeout(() => {
      navigate("/");
    }, 500);
  };

  return (
    <button className="btn" onClick={goToHome}>
      <img src={`${process.env.PUBLIC_URL}/images/home.png`} alt="" />
    </button>
  );
}
