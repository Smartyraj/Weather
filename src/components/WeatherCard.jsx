import React from "react";
import clear from "../assets/clear.png";
import cloudy from "../assets/cloudy.png";
import rain from "../assets/rain.png";
import snow from "../assets/snow.png";
import storm from "../assets/storm.png";
import fog from "../assets/fog.png";

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  // Map condition to an icon
  const getWeatherIcon = (condition) => {
    switch (condition) {
      case "Clear Sky":
      case "Mainly Clear":
        return clear;
      case "Partly Cloudy":
      case "Overcast":
        return cloudy;
      case "Light Drizzle":
      case "Rain":
      case "Rain Showers":
        return rain;
      case "Snowfall":
        return snow;
      case "Thunderstorm":
        return storm;
      case "Fog":
      case "Depositing Rime Fog":
        return fog;
      default:
        return cloudy;
    }
  };

  return (
    <div className="bg-white shadow-2xl rounded-2xl p-6 text-center w-80 mx-auto transition-transform hover:scale-105">
      <h2 className="text-2xl font-bold mb-2">{weather.city}</h2>
      <p className="text-gray-600 mb-4 text-sm">
        Latitude: {weather.latitude}, Longitude: {weather.longitude}
      </p>

      <img
        src={getWeatherIcon(weather.weathercode)}
        alt="Weather Icon"
        className="w-20 h-20 mx-auto mb-4"
      />

      <p className="text-4xl font-bold mb-2">
        🌡️ {weather.temperature}°C
      </p>
      <p className="text-lg">💨 Wind Speed: {weather.windSpeed} km/h</p>
      <p className="text-lg mt-1">🌍 Condition: {weather.weathercode}</p>
    </div>
  );
};

export default WeatherCard;
