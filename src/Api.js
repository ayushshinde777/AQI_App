import React, { useState, useRef } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
const AQIApp = () => {
  const [city, setCity] = useState("");
  const [aqi, setAqi] = useState(null);
  const inputRef = useRef();

  const fetchAQI = async () => {
    if (!city) return toast.error("Please enter a city name");

    try {
      const { data } = await axios.get(`https://api.waqi.info/feed/${city}/?token=14fc0e86d6f87a99a9715c37880180707feb6510`);
      if (data.status === "ok") {
        setAqi(data.data.aqi);
      } else {
        toast.error("City not found");
        setAqi(null);
        inputRef.current.focus();
      }
    } catch {
      toast.error("Error fetching AQI data");
    }
  };

  const getAqiClass = (aqi) => {
    if (aqi <= 50) return "good";
    if (aqi <= 100) return "moderate";
    if (aqi <= 150) return "unhealthy-sensitive";
    if (aqi <= 200) return "unhealthy";
    if (aqi <= 300) return "very-unhealthy";
    return "hazardous";
  };

  const getAqiMessage = (aqi) => {
    if (aqi <= 50) return "Good - Air quality is satisfactory.";
    if (aqi <= 100) return "Moderate - Air quality is acceptable.";
    if (aqi <= 150) return "Unhealthy for Sensitive Groups - Sensitive individuals may experience health effects.";
    if (aqi <= 200) return "Unhealthy - Everyone may experience health effects.";
    if (aqi <= 300) return "Very Unhealthy - Health alert: serious health effects.";
    return "Hazardous - Emergency conditions, entire population at risk.";
  };

  return (
    <div className={`app-container ${aqi !== null ? getAqiClass(aqi) : ""}`}>
      <ToastContainer />
      <div className="content-container">
        <h1>AQI Checker</h1>
        <div className="input-container">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            ref={inputRef}
          />
          <button onClick={fetchAQI}>Check AQI</button>
        </div>
        {aqi !== null && (
          <div className="aqi-info">
            <h2>AQI: {aqi}</h2>
            <p className="aqi-category">{getAqiMessage(aqi)}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AQIApp;
