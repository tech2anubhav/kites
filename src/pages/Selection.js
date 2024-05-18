import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HomeButton from "../components/HomeButton";

export default function Selection() {
  const navigate = useNavigate();

  const goToNext = () => setTimeout(() => navigate("/final"), 500);

  useEffect(() => {
    document.getElementById("body").className = "home page2";
  }, []);

  return (
    <div>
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
            <div className="btn" onClick={goToNext}>
              <img
                src={`${process.env.PUBLIC_URL}/images/services-1.png`}
                alt=""
              />
            </div>
            <h4>
              <span style={{ color: "#34a853" }}>ASO</span> and Creative
              Excellence
            </h4>
          </div>
          <div className="servicesItems">
            <div>
              <img
                src={`${process.env.PUBLIC_URL}/images/services-2.png`}
                alt=""
              />
            </div>
            <h4>
              <span style={{ color: "#f29900" }}>Diversify</span> with IOS &
              Exports
            </h4>
          </div>
          <div className="servicesItems">
            <div>
              <img
                src={`${process.env.PUBLIC_URL}/images/services-3.png`}
                alt=""
              />
            </div>
            <h4>
              <span style={{ color: "#4285f4" }}>Innovate</span> with Gaming
            </h4>
          </div>
          <div className="servicesItems">
            <div>
              <img
                src={`${process.env.PUBLIC_URL}/images/services-4.png`}
                alt=""
              />
            </div>
            <h4>
              <span style={{ color: "#ea4335" }}>Hypergrow</span> with ARO
            </h4>
          </div>
        </div>
      </div>
      <footer className="footer" style={{ justifyContent: "flex-end" }}>
        <HomeButton />
      </footer>
    </div>
  );
}
