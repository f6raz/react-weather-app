import React from "react";
import "./css-files/SearchBar.css";

export default function SearchBar({ city, setCity, fetchWeather }) {
  return (
    <div className="search-bar-container">
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="search-bar-input"
      />
      <button onClick={fetchWeather} className="search-bar-button">
        Get Weather
      </button>
    </div>
  );
}
