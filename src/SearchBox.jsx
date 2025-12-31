import { useState } from "react";
import { TextField, Button } from "@mui/material";
import "./SearchBox.css";

export default function SearchBox({ updateWeatherInfo }) {
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "7cb1484490c4e6d6e68e5016059620ca";

  const [city, setCity] = useState("");
  const [error, setError] = useState(false);

  const getWeatherInfo = async () => {
    try {
      const response = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
      );
      const jsonResponse = await response.json();

      if (jsonResponse.cod !== 200) {
        throw new Error(jsonResponse.message);
      }

      const result = {
        city: city,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelsLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
      };
      return result;
    } catch (err) {
      setError("City Not Found");
      return null;
    }
  };

  const handleChange = (event) => {
    setCity(event.target.value);
    setError(false); // clear error while typing
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const newInfo = await getWeatherInfo();
    if (newInfo) {
      updateWeatherInfo(newInfo);
      setCity(""); // clear input after successful fetch
    }
  };

  return (
    <div className="SearchBox">
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br />
        <br />
        <Button type="submit" variant="contained">
          Search
        </Button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </div>
  );
}