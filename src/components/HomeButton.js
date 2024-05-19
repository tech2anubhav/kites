import React, { forwardRef } from "react";
import { useNavigate } from "react-router-dom";

const HomeButton = forwardRef(function SliderButtons({ brand }, ref) {
  const navigate = useNavigate();

  const goToHome = () => {
    ref.current.play();
    setTimeout(() => {
      navigate("/");
    }, 500);
  };

  return (
    <button className="btn" onClick={goToHome}>
      <img
        src={`${process.env.PUBLIC_URL}/images/${brand || "aso"}/Home.png`}
        alt=""
      />
    </button>
  );
});

export default HomeButton;
