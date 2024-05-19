import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages";
import Selection from "./pages/Selection";
import "aos/dist/aos.css";
import "./assets/css/bootstrap.min.css";
import "./assets/css/style.css";

import Final from "./pages/Filnal";

export default function App() {
  return (
    <>
      <BrowserRouter basename="/kites">
        <Routes>
          <Route element={<Home />} path="/" />
          <Route element={<Selection />} path="/selection" />
          <Route element={<Final />} path="/final/:brand" />
        </Routes>
      </BrowserRouter>
    </>
  );
}
