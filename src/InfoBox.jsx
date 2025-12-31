import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";

export default function InfoBox({ info }) {
  if (!info) return null; // Avoid rendering if info is undefined

  // URLs for different weather types
  const INIT_URL = "https://images.unsplash.com/photo-1519944159858-806d435dc86b?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0";
  const HOT_URL = "https://images.unsplash.com/photo-1539197743054-036d0406ef80?q=80&w=1160&auto=format&fit=crop&ixlib=rb-4.1.0";
  const DUST_URL = "https://images.unsplash.com/photo-1621260938401-7bdad0aec8fd?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0";
  const RAINY_URL = "https://images.unsplash.com/photo-1527766833261-b09c3163a791?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0";

  // Determine image based on weather
  let imageUrl = INIT_URL; // default
  const weather = info.weather.toLowerCase();

  if (weather.includes("cloud")) {
    imageUrl = INIT_URL;
  } else if (weather.includes("rain") || weather.includes("drizzle") || weather.includes("thunderstorm")) {
    imageUrl = RAINY_URL;
  } else if (weather.includes("dust") || weather.includes("sand") || weather.includes("haze")) {
    imageUrl = DUST_URL;
  } else if (weather.includes("clear") || info.temp > 30) {
    imageUrl = HOT_URL;
  }

  return (
    <div className="InfoBox">
      <br /><br />
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={imageUrl}
            title={info.weather}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}
            </Typography>
            <Typography variant="body2" color="text.secondary" component="span">
              <p>Temperature = {info.temp}&deg;C</p>
              <p>Min Temperature = {info.tempMin}&deg;C</p>
              <p>Max Temperature = {info.tempMax}&deg;C</p>
              <p>Humidity = {info.humidity}%</p>
              <p>Weather can be described as <i>{info.weather}</i> and feels like {info.feelsLike}&deg;C</p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}