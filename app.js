let userInput = document.querySelector('#userInput');
let btn = document.querySelector('#btn');
let cityName1 = document.querySelector('.name');
let regionName = document.querySelector('.region');
let localTime = document.querySelector('.localtime');
let cityTemp = document.querySelector('.temp');
let aqiBadge = document.querySelector('.aqi-badge');
let airCond = document.querySelector('.cond');




function getValue(){

    name1 = userInput.value
    console.log(name1)
    fetchApi(name1)
}
async function fetchApi() {
    const response = await fetch(`http://api.weatherapi.com/v1/current.json?key=bb74234b374f44ab95e65426251411&q=${name1}&aqi=yes`)
    const data= await response.json();

    cityName1.textContent=`${data.location.name},${data.location.country}`;
    regionName.textContent=`${data.location.country}• Lat ${data.location.lat} , Lon ${data.location.lon}  `
    localTime.textContent=`${data.location.localtime}`;
    cityTemp.textContent=`${data.current.temp_c}`;
    aqiBadge.textContent=`PM.${data.current.air_quality.pm2_5} : ${data.current.air_quality.pm10}`;
    airCond.textContent=`${data.current.wind_dir} • Visibility: ${data.current.vis_km} km`;

}
btn.addEventListener('click',getValue)
