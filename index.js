const container = document.querySelector(".container");
const search = document.querySelector(".search-box button");
const weatherBox = document.querySelector(".weather-box");
const weatherDetails = document.querySelector(".weather-details");
const error404 = document.querySelector(".not-found");
search.addEventListener("click", ()=>{
    const apiKey = "6a5a5d1f92878d9584109afec80afe70";
    const city = document.querySelector(".search-box input").value;
    if(city == "")
        return;
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => response.json()).then(json =>{
        if(json.cod == "404"){
            container.style.height = "400px";
            weatherBox.classList.remove("active");
            weatherDetails.classList.remove("active");
            error404.classList.add("active");
            return;
        }
        container.style.height = "555px";
        weatherBox.classList.add("active");
        weatherDetails.classList.add("active");
        error404.classList.remove("active");
        const image = document.querySelector(".weather-box img");
        const temperature = document.querySelector(".weather-box .temperature");
        const description = document.querySelector(".weather-box .description");
        const humidity = document.querySelector(".weather-details .humidity span");
        const wind = document.querySelector(".weather-details .wind span");

        switch (json.weather[0].main){
            case "Clear":
                image.src = "/home/ali/Desktop/Git/Weather/weathreApp/Images/sunny.jpg";
                break;
            case "Rain":
                image.src="/home/ali/Desktop/Git/Weather/weatherApp/Images/rain.avif";
                break;
            case "Snow":
                image.src ="/home/ali/Desktop/Git/Weather/weatherApp/Images/snow.webp";
                break;
            case "Clouds":
                image.src = "/home/ali/Desktop/Git/Weather/weatherApp/Images/clouds.webp";
                break;
            case "Mist":
                image.src = "/home/ali/Desktop/Git/Weather/weatherApp/ˇImages/mist.avif";
                break;
            case "Haze":
                image.src = "/home/ali/Desktop/Git/Weather/weatherApp/Images/haze.avif";
                break;
            default:
                image.src = "/home/ali/Desktop/Git/Weather/weatherApp/Images/default.jpg";
       const container = document.querySelector(".container");
const search = document.querySelector(".search-box button");
const weatherBox = document.querySelector(".weather-box");
const weatherDetails = document.querySelector(".weather-details");
const error404 = document.querySelector(".not-found");
search.addEventListener("click", ()=>{
    const apiKey = "6a5a5d1f92878d9584109afec80afe70";
    const city = document.querySelector(".search-box input").value;
    if(city == "")
        return;
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => response.json()).then(json =>{
        if(json.cod == "404"){
            container.style.height = "400px";
            weatherBox.classList.remove("active");
            weatherDetails.classList.remove("active");
            error404.classList.add("active");
            return;
        }
        container.style.height = "555px";
        weatherBox.classList.add("active");
        weatherDetails.classList.add("active");
        error404.classList.remove("active");
        const image = document.querySelector(".weather-box img");
        const temperature = document.querySelector(".weather-box .temperature");
        const description = document.querySelector(".weather-box .description");
        const humidity = document.querySelector(".weather-details .humidity span");
        const wind = document.querySelector(".weather-details .wind span");

        switch (json.weather[0].main){
            case "Clear":
                image.src = "../Images/sunny.jpg";
                break;
            case "Rain":
                image.src ="../Images/rain.avif";
                break;
            case "Snow":
                image.src ="../Images/snow.webp";
                break;
            case "Clouds":
                image.src = "../Images/clouds.webp";
                break;
            case "Mist":
                image.src = "../Images/mist.avif";
                break;
            case "Haze":
                image.src = "../Images/haze.avif";
                break;
            default:
                image.src = "../Images/default.jpg";
        }
        wind.innerHTML = `${parseInt(json.wind.speed)}km/h`;
        description.innerHTML = `${json.weather[0].description}`;
        humidity.innerHTML = `${json.main.humidity}%`;
        temperature.innerHTML = `${parseInt(json.main.temp)}<span>°C</span>`;

        weatherBox.style.visibility = "visible";
        weatherDetails.style.visibility = "visible";
    });
});    
         image.src = "../Images/default.jpg";
        }
        wind.innerHTML = `${parseInt(json.wind.speed)}km/h`;
        description.innerHTML = `${json.weather[0].description}`;
        humidity.innerHTML = `${json.main.humidity}%`;
        temperature.innerHTML = `${parseInt(json.main.temp)}<span>°C</span>`;

        weatherBox.style.visibility = "visible";
        weatherDetails.style.visibility = "visible";
    });
});    
