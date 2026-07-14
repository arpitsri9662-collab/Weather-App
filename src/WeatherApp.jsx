import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";
import "./WeatherApp.css";

export default function WeatherApp() {

    const [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        feelsLike: 42.04,
        humidity: 24,
        temp: 40.8,
        tempMax: 40.8,
        tempMin: 40.8,
        weather: "overcast clouds",
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    };

    return (
        <div className="weather-app">
            <h1 className="weather-title">🌤️ Weather Forecast</h1>
            <p className="weather-subtitle">
                Search any city to get real-time weather updates
            </p>

            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} />
        </div>
    );
}