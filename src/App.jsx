import React, { useState } from "react";
import axios from "axios";
import SearchBar from "./components/Searchbar";
import WeatherCard from "./components/Weathercard";
import Loader from "./components/Loader";

const App = () => {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (cityName) => {
    try {
      setError("");
      setWeather(null);
      setLoading(true);

      // Step 1: Get latitude & longitude
      const geoResponse = await axios.get(
        `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`
      );

      if (!geoResponse.data.results || geoResponse.data.results.length === 0) {
        setError("City not found!");
        setLoading(false);
        return;
      }

      const { latitude, longitude, name, country } = geoResponse.data.results[0];

      // Step 2: Get current weather
      const weatherResponse = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );

      const currentWeather = weatherResponse.data.current_weather;

      setWeather({
        city: `${name}, ${country}`,
        latitude,
        longitude,
        temperature: currentWeather.temperature,
        windSpeed: currentWeather.windspeed,
        weathercode: getWeatherCondition(currentWeather.weathercode),
      });
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Map weather code to human-readable condition
  const getWeatherCondition = (code) => {
    const conditions = {
      0: "Clear Sky",
      1: "Mainly Clear",
      2: "Partly Cloudy",
      3: "Overcast",
      45: "Fog",
      48: "Depositing Rime Fog",
      51: "Light Drizzle",
      61: "Rain",
      71: "Snowfall",
      80: "Rain Showers",
      95: "Thunderstorm",
    };
    return conditions[code] || "Unknown";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 to-blue-700 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold text-white mb-6 drop-shadow-lg">
        Weather App
      </h1>
      <SearchBar onSearch={fetchWeather} />

      {loading && <Loader />}
      {error && <p className="text-red-600 mt-4">{error}</p>}
      {!loading && <WeatherCard weather={weather} />}
    </div>
  );
};

export default App;
