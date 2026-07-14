import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';


export default function InfoBox({info}) {
    const COLD_URL = "https://images.unsplash.com/photo-1608581796221-415be903abdb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8c25vd2ZhbGx8ZW58MHx8MHx8fDA%3D";
    const HOT_URL = "https://images.unsplash.com/photo-1545955413-209e03defb1f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aG90JTIwZGF5fGVufDB8fDB8fHww";
    const RAINY_URL = "https://images.unsplash.com/photo-1643119222678-131a90659e0e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODR8fHJhaW55JTIwZGF5fGVufDB8fDB8fHww";

    return (
        <div className="InfoBox">
            <div className='CardContainer'>
            <Card elevation={8}>
      <CardMedia
        sx={{ height: 220 }}
        image={info.humidity>80 ? RAINY_URL : info.temp > 25 ? HOT_URL : COLD_URL}
        title={info.weather}
      />
      <CardContent>
        <Typography
          gutterBottom
          variant="h5"
          component="div"
          sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
         >
         <b>{info.city}</b>{info.humidity>80 ? <ThunderstormIcon/> : info.temp > 25 ? <SunnyIcon/> : <AcUnitIcon/>}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         <p className='temp'><b>🌡 Temperature: {info.temp}&deg;C</b></p>
         <p className='humid'><b>💧 Humidity: {info.humidity}%</b></p>
         <p className='min'><b>📉 Min Temp: {info.tempMin}&deg;C</b></p>
         <p className='max'><b>📈 Max Temp: {info.tempMax}&deg;C</b></p>
         <p className='feel'><b>The weather is describes as ☁  <i>{info.weather}</i> & Feels LIke 🥶 {info.feelsLike}&deg;C</b></p>
        </Typography>
      </CardContent>
    </Card>
    </div>
        </div>
    );
}

