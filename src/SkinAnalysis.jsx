
import React, { useState } from "react";
import "./SkinAnalysis.css";

function SkinAnalysis() {
  const [skinType, setSkinType] = useState("");
  const [concern, setConcern] = useState("");
  const [sensitivity, setSensitivity] = useState("");
  const [profile, setProfile] = useState(null);
  const [budget, setBudget] = useState("");

  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!skinType || !concern || !sensitivity || !budget) {
      alert("Please answer all questions.");
      return;
    }

    setLoading(true);
    setAnalysis("");
    setError("");

    try {
      const response = await fetch("http://127.0.0.1:5000/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          skinType,
          concern,
          sensitivity,
          budget,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Analysis failed.");
      }

      setAnalysis(data.analysis);
      setProfile(data.profile);
    } catch (err) {
      setError("Unable to connect to SKINORA AI. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="analysis-page">
      <div className="analysis-container">

        <div className="analysis-header">
          <h1>Let's Understand Your Skin</h1>
          <p>
            Your skin is unique. Let's find a routine
            that understands your needs.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="analysis-card">
            <label>01. What is your skin type?</label>
            <select value={skinType} onChange={(e) => setSkinType(e.target.value)}>
              <option value="">Select your skin type</option>
              <option>Dry</option>
              <option>Oily</option>
              <option>Combination</option>
              <option>Normal</option>
              <option>Not sure</option>
            </select>
          </div>

          <div className="analysis-card">
            <label>02. What is your main skin concern?</label>
            <select value={concern} onChange={(e) => setConcern(e.target.value)}>
              <option value="">Select your concern</option>
              <option>Acne and pimples</option>
              <option>Dark spots</option>
              <option>Tan</option>
              <option>Dryness</option>
              <option>Uneven skin tone</option>
            </select>
          </div>

          <div className="analysis-card">
            <label>03. Is your skin sensitive?</label>
            <select value={sensitivity} onChange={(e) => setSensitivity(e.target.value)}>
              <option value="">Select an option</option>
              <option>Yes</option>
              <option>No</option>
              <option>Sometimes</option>
            </select>
          </div>

          <div className="analysis-card">
            <label>04. What is your monthly skincare budget?</label>
            <select value={budget} onChange={(e) => setBudget(e.target.value)}>
              <option value="">Select your budget</option>
              <option>Below ₹500</option>
              <option>₹500–₹1,000</option>
              <option>₹1,000–₹2,000</option>
              <option>Above ₹2,000</option>
            </select>
          </div>

          <button type="submit" className="analysis-button" disabled={loading}>
            {loading ? "Analyzing Your Skin..." : "Submit Skin Analysis →"}
          </button>

        </form>

        {error && (
          <div className="analysis-card">
            <p>{error}</p>
          </div>
        )}

{profile && (
  <div className="analysis-card">
    <h2>Your Skin Profile 🌿</h2>

    <p><strong>Skin Type:</strong> {profile.skinType}</p>
    <p><strong>Main Concern:</strong> {profile.concern}</p>
    <p><strong>Sensitivity:</strong> {profile.sensitivity}</p>
    <p><strong>Monthly Budget:</strong> {profile.budget}</p>
  </div>
)}

        {analysis && (
          <div className="analysis-card">
            <h2>Your SKINORA AI Results 🌿</h2>
            <p style={{ whiteSpace: "pre-wrap", lineHeight: "1.8" }}>
              {analysis}
            </p>
            <small>
              Educational skincare guidance only, not a medical diagnosis.
            </small>
          </div>
        )}

      </div>
    </div>
  );
}

export default SkinAnalysis;

