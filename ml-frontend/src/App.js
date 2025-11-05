import React, { useState } from "react";
import axios from "axios";

function App() {
  const [sqft, setSqft] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [bathrooms, setBathrooms] = useState("");
  const [price, setPrice] = useState(null);

  const handlePredict = async () => {
    try {
      const res = await axios.post("http://localhost:8000/predict", {
        sqft: Number(sqft),
        bedrooms: Number(bedrooms),
        bathrooms: Number(bathrooms),
      });
      setPrice(res.data.predicted_price);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ margin: "40px auto", maxWidth: "400px" }}>
      <h2>🏠 House Price Predictor</h2>

      <input
        type="number"
        placeholder="Square Feet"
        value={sqft}
        onChange={(e) => setSqft(e.target.value)}
      /><br /><br />

      <input
        type="number"
        placeholder="Bedrooms"
        value={bedrooms}
        onChange={(e) => setBedrooms(e.target.value)}
      /><br /><br />

      <input
        type="number"
        placeholder="Bathrooms"
        value={bathrooms}
        onChange={(e) => setBathrooms(e.target.value)}
      /><br /><br />

      <button onClick={handlePredict}>Predict</button>

      {price && <h3>Estimated Price: ₹{price} Lakh</h3>}
    </div>
  );
}

export default App;
