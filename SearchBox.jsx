import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';
export default function SearchBox({ updateInfo }){
    let API_URL="https://api.openweathermap.org/data/2.5/weather";
    let API_KEY="f701ca9a4af714921fb8693c591275c3";
    let [city,setCity]=useState("");
    let [error,setError]=useState(false);
    let getWeatherInfo=async()=>{
        try{
             let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
             let jsonResponse= await response.json();
             console.log(jsonResponse);
             let result={
             City:city,
             Temperature: jsonResponse.main.temp,
             Max_Temp:jsonResponse.main.temp_max,
             Min_Temp:jsonResponse.main.temp_min,
             Humidity:jsonResponse.main.humidity,
             Feelslike:jsonResponse.main.feels_like,
             Weather:jsonResponse.weather[0].description
        }
        console.log(result);
        return result;
        }catch(err){
            throw err;
        }
    };


    let handleSubmit=(event)=>{
        setCity(event.target.value);
    }
    let onSubmit= async (event)=>{
        try{
           event.preventDefault();
        console.log(city);
        let newInfo= await getWeatherInfo();
        updateInfo(newInfo);
        setCity(""); 
        }catch{
            setError(true);
        }
    }
    return(
         <div className='SearchBox'>
            <form onSubmit={onSubmit}>
                <TextField id="City" label="City Name" variant="outlined" required onChange={handleSubmit} value={city} />
                <br></br>
                <br></br>
                <Button variant="contained" type='submit'>Contained</Button>
                {error && <p style={{color:"red"}}>No such place exists!</p>}
            </form>

        </div>
    )
}