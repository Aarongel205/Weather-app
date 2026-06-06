import { useEffect, useState, useRef} from 'react'
import searchIcon from './assets/search-icon.png'
import humidityIcon from './assets/images/humidity.png'
import windIcon from './assets/images/wind.png'

import clearIcon from './assets/images/clear.png'
import cloudIcon from './assets/images/clouds.png'
import drizzleIcon from './assets/images/drizzle.png'
import mistIcon from './assets/images/mist.png'
import rainIcon from './assets/images/rain.png'
import snowIcon from './assets/images/snow.png'

import cloudyNight from './assets/images/nightImage/cloudy-night.png'
import drizzleNight from './assets/images/nightImage/drizzle-night.png'
import clearNight from './assets/images/nightImage/half-moon.png'
import mistNight from './assets/images/nightImage/night-mist.png'
import rainyNight from './assets/images/nightImage/rainy-night.png'
import snowyNight from './assets/images/nightImage/snowyNight.png'

function App(city) {

  const[weatherData, setWeatherData] = useState(false);
  const inputRef = useRef();
  const hour = new Date().getHours();
  const isDay = hour >= 6 && hour < 18;

  const allIcons = {
    "01d": clearIcon,
    "01n": clearIcon,
    "02d": cloudIcon,
    "02n": cloudIcon,
    "03d": cloudIcon,
    "03n": cloudIcon,
    "04d": drizzleIcon,
    "04n": drizzleIcon,
    "09d": rainIcon,
    "09n": rainIcon,
    "10d": rainIcon,
    "10n": rainIcon,
    "13d": snowIcon,
    "13n": snowIcon,
  }

  const allNightIcons = {
    "01d": clearNight,
    "01n": clearNight,
    "02d": cloudyNight,
    "02n": cloudyNight,
    "03d": cloudyNight,
    "03n": cloudyNight,
    "04d": drizzleNight,
    "04n": drizzleNight,
    "09d": rainyNight,
    "09n": rainyNight,
    "10d": rainyNight,
    "10n": rainyNight,
    "13d": snowyNight,
    "13n": snowyNight,
  }

  const search = async (city) => {
    try{
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
      const response = await fetch(url);
      const data = await response.json();

      console.log(data)
      
      const icon = isDay ? allIcons[data.weather[0].icon] || clearIcon : allNightIcons[data.weather[0].icon] || clearNight;
      setWeatherData({
        name: data.name,
        temperature: Math.floor(data.main.temp),
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        weatherIcon: icon,
      })
    }catch(error){

    }

  }
  useEffect(() => {
      search("Bulua");
    }, []);
    
  return (
    <section className='bg-linear-to-r from-white-500 to-[#f8f9fa] flex w-full h-screen justify-center items-center'>
      <div className='bg-linear-to-bl rounded-lg from-green-500 to-blue-500 w-100 h-120'>
        <div className='flex w-full flex-row justify-center items-center mt-10'>
          <input ref={inputRef} className='rounded-lg border border-white p-1 outline-0' type='text'></input>
          <img className='size-10 p-2 ml-5 bg-white rounded-2xl' onClick={() => search(inputRef.current.value)} src={searchIcon}></img>
        </div>
        <div className=' w-full justify-center items-center mt-10'>
          <div className='flex flex-col justify-center items-center'>
            <h1 className='text-3xl'>{weatherData.name}</h1>
            <div className='w-full flex flex-row text-center justify-center items-center'>
               <img className='size-50' src={weatherData.weatherIcon}></img>
               <h1 className='text-5xl'>{weatherData.temperature}°C</h1>
            </div>
          </div>
          <div className='flex flex-row'>
            <div className='w-full justify-center flex items-center flex-row'>
              <img className='size-7 mr-2' src={humidityIcon}></img>
              <div>
                <p>Humidity</p>
                <p>{weatherData.humidity}%</p>
              </div>
            </div>

            <div className='w-full justify-center flex items-center flex-row'>
              <img className='size-7 mr-2' src={windIcon}></img>
              <div>
                <p>Wind Speed</p>
                <p>{weatherData.windSpeed}km/h</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default App
