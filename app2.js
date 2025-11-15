let userInput = document.querySelector('#userInput');
let btn = document.querySelector('#btn');
let cityName1 = document.querySelector('.name');
let regionName = document.querySelector('.region');
let localTime = document.querySelector('.localtime');
let cityTemp = document.querySelector('.temp');
let aqiBadge = document.querySelector('.aqi-badge');
let airCond = document.querySelector('.cond');
let airFeels = document.querySelector('.feels');

let humidity = document.querySelector('.humidity');
let pressure = document.querySelector('.pressure');
let uv = document.querySelector('.uv');
let gust = document.querySelector('.gust');
let precip = document.querySelector('.precip');
let pm10 = document.querySelector('.pm10');

let weatherIcon = document.querySelector('.weather-icon');

function getValue() {
    name1 = userInput.value;
    fetchApi(name1);
}

async function fetchApi() {
    const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=bb74234b374f44ab95e65426251411&q=${name1}&aqi=yes`);
    const data = await response.json();

    cityName1.textContent = `${data.location.name}, ${data.location.country}`;
    regionName.textContent = `${data.location.region} • Lat ${data.location.lat}, Lon ${data.location.lon}`;
    localTime.textContent = data.location.localtime;
    cityTemp.textContent = `${data.current.temp_c}°C`;
    aqiBadge.textContent = `PM2.5: ${data.current.air_quality.pm2_5}`;

    airCond.textContent = `${data.current.condition.text} • Visibility: ${data.current.vis_km} km`;
    airFeels.textContent = `Feels like ${data.current.feelslike_c}°C • Wind ${data.current.wind_dir} ${data.current.wind_kph} kph`;

    humidity.textContent = `${data.current.humidity}%`;
    pressure.textContent = `${data.current.pressure_mb} mb`;
    uv.textContent = `${data.current.uv}`;
    gust.textContent = `${data.current.gust_kph} kph`;
    precip.textContent = `${data.current.precip_mm} mm`;
    pm10.textContent = `${data.current.air_quality.pm10}`;

    weatherIcon.src = "https:" + data.current.condition.icon;

}

btn.addEventListener('click', getValue);
