import { useState } from "react";
import "./App.css";

function App() {
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(65);
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    if (!height || !weight) return;
    const h = height / 100;
    const bmiValue = weight / (h * h);
    setBmi(Number(bmiValue.toFixed(2)));
    if (bmiValue < 18.5) setCategory("Underweight");
    else if (bmiValue < 24.9) setCategory("Normal weight");
    else if (bmiValue < 29.9) setCategory("Overweight");
    else setCategory("Obesity");
  };

  return (
    <div className="bmi-container">
      <h1 className="bmi-title">BMI Calculator</h1>
      <div className="bmi-form">
        <div className="bmi-input-group">
          <label htmlFor="height">Height (cm)</label>
          <input
            id="height"
            type="number"
            min={50}
            max={250}
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            className="bmi-input"
          />
        </div>
        <div className="bmi-input-group">
          <label htmlFor="weight">Weight (kg)</label>
          <input
            id="weight"
            type="number"
            min={10}
            max={300}
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value))}
            className="bmi-input"
          />
        </div>
        <button className="bmi-btn" onClick={calculateBMI}>
          Calculate
        </button>
      </div>
      {bmi !== null && (
        <div className="bmi-result">
          <div className="bmi-value">
            Your BMI: <span>{bmi}</span>
          </div>
          <div
            className={`bmi-category bmi-${category
              .replace(/\s/g, "-")
              .toLowerCase()}`}
          >
            {category}
          </div>
        </div>
      )}
      <footer className="bmi-footer">Kiratipat [6711860001]</footer>
    </div>
  );
}

export default App;
