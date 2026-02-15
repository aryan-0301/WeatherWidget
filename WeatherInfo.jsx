import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function WeatherInfo(){
    const [weatherInfo,setWeatherInfo]=useState({
        City: "Search for a city",
        Temperature: "--",
        Max_Temp: "--",
        Min_Temp: "--",
        Humidity: "--",
        Feelslike: "--",
        Weather: "No data yet",
    })
    let updatInfo=(val)=>{
        setWeatherInfo(val);
    }
    return(
        <div>
            <h1>Weather Widget by Aryan</h1>
            <SearchBox updateInfo={updatInfo}></SearchBox>
            <InfoBox info={weatherInfo}/>
        </div>
    )

}