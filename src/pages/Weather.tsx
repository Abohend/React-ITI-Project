import { useState, useEffect, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { WeatherData } from "../types";

const API_KEY = "164969b9a2617024e330fe0c78a1f6c4";

export default function Weather() {
    const navigate = useNavigate();
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [loadingLocation, setLoadingLocation] = useState(false);

    useEffect(() => {
        getCurrentLocationWeather();
    }, []);

    const getCurrentLocationWeather = async () => {
        if (!navigator.geolocation) {
            return;
        }

        setLoadingLocation(true);
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;
                    const response = await fetch(
                        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
                    );

                    if (!response.ok)
                        throw new Error("Failed to fetch weather");

                    const data = await response.json();
                    setWeather(data);
                    setError("");
                } catch (err) {
                    console.error(
                        "Error fetching current location weather:",
                        err
                    );
                } finally {
                    setLoadingLocation(false);
                }
            },
            (error) => {
                console.error("Geolocation error:", error);
                setLoadingLocation(false);
            }
        );
    };

    const fetchWeather = async (searchCity: string) => {
        if (!searchCity.trim()) return;

        setLoading(true);
        setError("");

        try {
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=${API_KEY}&units=metric`
            );

            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error("City not found");
                }
                throw new Error("Error fetching weather data");
            }

            const data = await response.json();
            setWeather(data);
            setError("");
        } catch (err) {
            setError((err as Error).message);
            setWeather(null);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        fetchWeather(city);
    };

    return (
        <div style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
            <nav
                style={{
                    backgroundColor: "white",
                    borderBottom: "1px solid #ddd",
                    padding: "20px",
                }}
            >
                <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
                    <button
                        onClick={() => navigate("/dashboard")}
                        style={{
                            padding: "8px 16px",
                            backgroundColor: "#1890ff",
                            color: "white",
                            border: "none",
                            cursor: "pointer",
                            fontSize: "14px",
                            fontWeight: "bold",
                        }}
                    >
                        Back
                    </button>
                </div>
            </nav>

            <main
                style={{
                    maxWidth: "1200px",
                    margin: "0 auto",
                    padding: "30px 20px",
                }}
            >
                <h1
                    style={{
                        fontSize: "28px",
                        fontWeight: "bold",
                        marginBottom: "30px",
                    }}
                >
                    Weather
                </h1>

                <form
                    onSubmit={handleSubmit}
                    style={{
                        backgroundColor: "white",
                        border: "1px solid #ddd",
                        padding: "20px",
                        marginBottom: "30px",
                        display: "flex",
                        gap: "10px",
                        flexWrap: "wrap",
                    }}
                >
                    <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Enter city name..."
                        style={{
                            flex: 1,
                            minWidth: "200px",
                            padding: "10px",
                            border: "1px solid #ddd",
                            fontSize: "14px",
                        }}
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            padding: "10px 20px",
                            backgroundColor: "#1890ff",
                            color: "white",
                            border: "none",
                            cursor: loading ? "not-allowed" : "pointer",
                            fontSize: "14px",
                            fontWeight: "bold",
                            opacity: loading ? 0.6 : 1,
                        }}
                    >
                        {loading ? "Searching..." : "Search"}
                    </button>
                </form>

                {error && (
                    <div
                        style={{
                            backgroundColor: "#ffebee",
                            border: "1px solid #f5222d",
                            color: "#d32f2f",
                            padding: "15px",
                            marginBottom: "20px",
                        }}
                    >
                        {error}
                    </div>
                )}

                {loadingLocation && (
                    <div
                        style={{
                            backgroundColor: "#e6f7ff",
                            border: "1px solid #91d5ff",
                            color: "#0050b3",
                            padding: "15px",
                            marginBottom: "20px",
                        }}
                    >
                        Getting your location weather...
                    </div>
                )}

                {weather && (
                    <div
                        style={{
                            backgroundColor: "white",
                            border: "1px solid #ddd",
                            padding: "30px",
                            borderRadius: "4px",
                        }}
                    >
                        <h2
                            style={{
                                fontSize: "24px",
                                fontWeight: "bold",
                                marginBottom: "20px",
                                color: "#333",
                            }}
                        >
                            {weather.name}
                        </h2>
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns:
                                    "repeat(auto-fit, minmax(200px, 1fr))",
                                gap: "20px",
                            }}
                        >
                            <div>
                                <div
                                    style={{
                                        fontSize: "12px",
                                        color: "#999",
                                        marginBottom: "4px",
                                    }}
                                >
                                    Temperature
                                </div>
                                <div
                                    style={{
                                        fontSize: "32px",
                                        fontWeight: "bold",
                                        color: "#1890ff",
                                    }}
                                >
                                    {Math.round(weather.main.temp)}°C
                                </div>
                            </div>
                            <div>
                                <div
                                    style={{
                                        fontSize: "12px",
                                        color: "#999",
                                        marginBottom: "4px",
                                    }}
                                >
                                    Description
                                </div>
                                <div
                                    style={{
                                        fontSize: "16px",
                                        color: "#333",
                                        textTransform: "capitalize",
                                    }}
                                >
                                    {weather.weather[0].description}
                                </div>
                            </div>
                            <div>
                                <div
                                    style={{
                                        fontSize: "12px",
                                        color: "#999",
                                        marginBottom: "4px",
                                    }}
                                >
                                    Humidity
                                </div>
                                <div
                                    style={{
                                        fontSize: "24px",
                                        fontWeight: "bold",
                                        color: "#333",
                                    }}
                                >
                                    {weather.main.humidity}%
                                </div>
                            </div>
                            {weather.weather[0].icon && (
                                <div style={{ textAlign: "center" }}>
                                    <img
                                        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                                        alt="Weather"
                                        style={{
                                            width: "80px",
                                            height: "80px",
                                        }}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {!weather && !loading && !loadingLocation && (
                    <div
                        style={{
                            backgroundColor: "white",
                            border: "1px solid #ddd",
                            padding: "40px",
                            textAlign: "center",
                            color: "#666",
                        }}
                    >
                        <div style={{ fontSize: "16px", marginBottom: "10px" }}>
                            Enter a city name to see weather information
                        </div>
                        <div style={{ fontSize: "14px", color: "#999" }}>
                            Or allow location access to see your local weather
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
