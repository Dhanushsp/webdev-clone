// http://api.openweathermap.org/data/2.5/weather?q={CITY_NAME}&appid={YOUR_API_KEY}&units=imperial
let API_KEY = 'd81027815a29b33157976c2aaaa5c801'

getWeatherData = (city)=>{
    const URL = 'http://api.openweathermap.org/data/2.5/weather'

    const Full_Url =`${URL}?q=${city}&appid=${API_KEY}&units=metric`;
    const weatherPromise =fetch(Full_Url);
    console.log(Full_Url)
    console.log(city)

    return weatherPromise.then((response)=>{
        return response.json()
    })
}

function searchCity(){
    const city = document.getElementById('city-input').value;

    getWeatherData(city)
    .then((response)=>{
        showWeatherData(response)
        console.log(response)
    })
    .catch((err)=>{
        console.log(err)
    })
}

showWeatherData = (weatherdata)=>{
    document.getElementById('city-name').innerText = weatherdata.name;
    document.getElementById('weather-type').innerText = weatherdata.weather[0].main;
    document.getElementById('temp').innerText = weatherdata.main.temp;
    document.getElementById('min-temp').innerText = weatherdata.main.temp_min;
    document.getElementById('max-temp').innerText = weatherdata.main.temp_max;
}

