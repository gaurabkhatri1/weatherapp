import axios from "axios";
import React, { useEffect, useState } from "react";

const apikey = "720dccbed8b92e8579c30b767aaf1644";

function Home() {
    const [city, setCity] = useState("Kathmandu");
    const [weather, setWeather] = useState(null);
    const [unit, setUnit] = useState(localStorage.getItem('unit') || "metric");

    useEffect(() => {
        fetchWeather(city);
    }, [city, unit]);

    const fetchWeather = async (selectedCity) => {
        try {
            const response = await axios.get(
                `https://api.openweathermap.org/data/2.5/weather?q=${selectedCity}&appid=${apikey}&units=${unit}`
            );
            setWeather(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleUnitChange = () => {
        const newUnit = unit === "metric" ? "imperial" : "metric";
        setUnit(newUnit);
        localStorage.setItem('unit', newUnit);
    };

    return (
        <div className="content">
            <div className="controls-bar">
                <select className="city-select" value={city} onChange={(e) => setCity(e.target.value)}>
                    <option value="Kathmandu">Kathmandu</option>
                    <option value="New York">New York</option>
                    <option value="London">London</option>
                    <option value="Tokyo">Tokyo</option>
                    <option value="Sydney">Sydney</option>
                </select>

                <button className="unit-btn" onClick={handleUnitChange}>
                    °{unit === "metric" ? "F" : "C"}
                </button>
            </div>

            {weather && (
                <div className="weather-card">
                    <h2 className="city-title">{weather.name}</h2>

                    <img
                        className="weather-icon"
                        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                        alt={weather.weather[0].description}
                    />

                    <h1 className="temp-display">
                        {Math.round(weather.main.temp)}°{unit === "metric" ? "C" : "F"}
                    </h1>

                    <p className="condition-text">{weather.weather[0].description}</p>

                    <div className="weather-details">
                        <div className="detail-item">
                            <span>Humidity</span>
                            <strong>{weather.main.humidity}%</strong>
                        </div>
                        <div className="detail-item">
                            <span>Wind</span>
                            <strong>{weather.wind?.speed} {unit === "metric" ? "m/s" : "mph"}</strong>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Home;