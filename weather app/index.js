const apiUrl='https://api.openweathermap.org/data/2.5/weather?units=metric&q=';
const apiKey='09d0227ccef9fd772486e151cafe96c7';


const city=document.querySelector('.city');
const temp=document.querySelector('.temp');
const humiPara=document.querySelector('.humi-para');
const windPara=document.querySelector('.wind-para');
const searchInput=document.querySelector('.search input');
const searchbtn=document.querySelector('.search button');
const weatherIcon=document.querySelector('.weather-icon');
const weather=document.querySelector('.weather');
  const error=document.querySelector('.error');


async function getWeatherData(cityinput) {
    const response=await fetch(apiUrl + cityinput + `&appid=${apiKey}`);
    if(response.status==404){
        error.style.display='block';
        weather.style.display='none';
    }else{

    
    var data=await response.json();
    console.log(data);
    

    city.innerHTML= `${data.name}`;
    temp.innerHTML= `${Math.round(data.main.temp)}°C`;
    humiPara.innerHTML= `${data.main.humidity}%`;
    windPara.innerHTML= `${data.wind.speed}km/h`;
    weather.style.display='block';
    error.style.display='none';

    if(data.weather[0].main=='Clouds'){
       weatherIcon.src='cloud.png.png';
    }
    if(data.weather[0].main=='Rains'){
        weatherIcon.src='rain.png.png';
    }
    if(data.weather[0].main=='Clear'){
        weatherIcon.src='clear.png.png';
    }
    if(data.weather[0].main=='Drizzle'){
        weatherIcon.src='drizzle.png.png';
    }
    if(data.weather[0].main=='Mist'){
        weatherIcon.src='mist.png.png';
    }
    
    
}
}

searchbtn.addEventListener('click',()=>{
    getWeatherData(searchInput.value);
    


});