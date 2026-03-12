import { useState, useEffect } from "react";
import "./App.css";

import AdvisoryForm from "./components/AdvisoryForm";
import AdvisoryResult from "./components/AdvisoryResult";

import farmer1 from "./assets/images/image1.png";
import farmer2 from "./assets/images/image2.png";
import farmer3 from "./assets/images/image3.png";
import farmer4 from "./assets/images/image4.png";

function App() {

  const [result, setResult] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [farmer1, farmer2, farmer3, farmer4];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-container">

      {/* HEADER */}
      <header className="header">
        <h1>🌱 Smart Crop Advisory</h1>
        <p>Weed management guidance for farmers</p>
      </header>

      {/* HERO SLIDER */}
      <div className="hero">

        {slides.map((slide, index) => (
          <img
            key={index}
            src={slide}
            className={`slide ${index === currentSlide ? "active" : ""}`}
            alt="farmer"
          />
        ))}

        <div className="hero-text">
          <h2>Empowering Farmers with Smart Advisory</h2>
          <p>Weather-based crop and weed management recommendations</p>
        </div>

      </div>

      {/* FORM */}
      <AdvisoryForm onResult={setResult} />

      {/* RESULT */}
      {result && <AdvisoryResult result={result} />}

    </div>
  );
}

export default App;