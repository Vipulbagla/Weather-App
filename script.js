const API_KEY = "8b8cbba6b3613f7f5c7f03a3fad3a198";
const url = "https://api.openweathermap.org/data/2.5/weather?q="

const searchBox = document.querySelector(".search input")
const searchBtn = document.querySelector(".search button")
const weathetIcon = document.querySelector('.weather-icon')


async function getWeather(city) {
    const response = await fetch(url + city + `&appid=${API_KEY}&units=metric`)
    let data = await response.json();

    if (response.status == 404) return;

    document.querySelector(".city").innerHTML = data.name
    document.querySelector(".temp").innerHTML = `${Math.round(data.main.temp)}°C`
    document.querySelector(".Wind").innerHTML = `${data.wind.speed}Km/h`
    document.querySelector(".humidity").innerHTML = `${data.main.humidity}%`

    const weatherCondition = data.weather[0].main

    switch (weatherCondition) {
        case 'Clouds':
            weathetIcon.src = "images/clouds.png";
            break;
        case 'Clear':
            weathetIcon.src = "images/clear.png";
            break;
        case 'Rain':
            weathetIcon.src = "images/rain.png";
            break;
        case 'Drizzle':
            weathetIcon.src = "images/drizzle.png";
            break;
        case 'Mist':
            weathetIcon.src = "images/mist.png";
            break;

        default:
            break;
    }


}


searchBtn.addEventListener('click', () => {

    getWeather(searchBox.value);


})