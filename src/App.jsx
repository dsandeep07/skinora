
import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import SkinAnalysis from "./SkinAnalysis";
import "./App.css";

function Home() {
  return (
    <>
      <nav className="navbar">
        <h2>SKINORA</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#ingredients">Ingredients</a>
          <a href="#products">Products</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div>
          <h1>Understand Your Skin. Love Your Skin.</h1>
          <p>
            Discover skincare that understands your skin,
            your concerns and your needs.
          </p>
          <Link to="/analysis" className="hero-button">
            Start Skin Analysis
          </Link>
        </div>
      </section>

      <section className="features" id="about">
        <h2>Your Skin Deserves Better</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>Skin Analysis</h3>
            <p>Understand your skin type and concerns.</p>
          </div>
          <div className="feature-card" id="ingredients">
            <h3>Ingredient Guide</h3>
            <p>Learn about skincare ingredients.</p>
          </div>
          <div className="feature-card" id="products">
            <h3>Smart Recommendations</h3>
            <p>Explore products that match your needs.</p>
          </div>
        </div>
      </section>

      <footer>
        <h2>SKINORA</h2>
        <p>YOUR SKIN. YOUR SCIENCE.</p>
      </footer>
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/analysis" element={<SkinAnalysis />} />
    </Routes>
  );
}

export default App;
