import SearchBox from './SearchBox';
import InfoBox from "./InfoBox";
import { useState } from 'react';

export default function WeatherApp(){
  let [weatherInfo,setWeatherInfo]=useState({
    city: "Mumbai",
    feelsLike: 24.84,
    temp: 25.05,
    tempMin: 23.33,
    tempMax: 26.67,
    humidity: 78,
    weather: "scattered clouds"
  });

let updateWeatherInfo=(newInfo)=>{
  setWeatherInfo(newInfo);
}

  return (<div style={{textAlign:"center"}}>
    <h2>Weather App By Lakhan</h2>
    <SearchBox updateWeatherInfo={updateWeatherInfo} />
    <InfoBox info={weatherInfo} />
  </div>)
}