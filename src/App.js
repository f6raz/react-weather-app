import React, { useState } from "react";

import SearchBar from "./components/SearchBar";
import WeatherDisplay from "./components/WeatherDisplay";
import Message from "./components/Message";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=d2415880312642399e545707251208&q=${city.trim()}`
      );

      if (!response.ok) {
        setError("City not found, please try again.");
        setWeather(null);
        setLoading(false);
        return;
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError("Failed to fetch weather data. Try again later.");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
     
      <h1 style={{ textAlign: "center" }}>Search the weather</h1>

      <SearchBar city={city} setCity={setCity} fetchWeather={fetchWeather} />

      <Message loading={loading} error={error} />

      <WeatherDisplay weather={weather} />
     
    </div>
  );
}

export default App;
