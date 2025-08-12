import React from "react";
import "./css-files/WeatherDisplay.css";

export default function WeatherDisplay({ weather }) {
  if (!weather) return null;

  return (
    <div className="weather-display">
      <h2>{weather.location.name}</h2>
      <p>{weather.current.condition.text}</p>
      <p className="temperature">{weather.current.temp_c}°C</p>
      <img
        src={weather.current.condition.icon}
        alt={weather.current.condition.text}
      />
    </div>
  );
}
