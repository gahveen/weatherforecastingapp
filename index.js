const apiKey = "554d99bc3100d7392dca3da526b1cd11";
const input = document.querySelector(".input-part input");
const infoTxt = document.querySelector(".info-txt");

const temp = document.querySelector(".numb");
const weatherDesc = document.querySelector(".weather");
const locationEl = document.querySelector(".location span");
const feelsLike = document.querySelector(".numb-2");
const humidityEl = document.querySelector(".humidity span");
const windEl = document.querySelector(".wind span");
const dateTimeEl = document.querySelector(".date-time span");
const weatherIcon = document.querySelector(".weather-part img");

document.querySelector("button").addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(onSuccess, onError);
  } else {
    infoTxt.innerText = "Geolocation not supported";
  }
});

input.addEventListener("keyup", (e) => {
  if (e.key === "Enter" && input.value.trim() !== "") {
    fetchWeatherByCity(input.value);
  }
});

function fetchWeatherByCity(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
  fetchWeather(url);
}

function onSuccess(position) {
  const { latitude, longitude } = position.coords;
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${apiKey}`;
  fetchWeather(url);
}

function onError(error) {
  infoTxt.innerText = error.message;
}

function fetchWeather(url) {
  infoTxt.innerText = "Getting weather...";
  fetch(url)
    .then((res) => res.json())
    .then((data) => updateWeather(data))
    .catch(() => {
      infoTxt.innerText = "Something went wrong";
    });
}

function updateWeather(data) {
  if (data.cod === "404" || data.cod === 404) {
    infoTxt.innerText = "City not found!";
    return;
  }
  infoTxt.innerText = "";

  temp.innerText = Math.round(data.main.temp);
  weatherDesc.innerText = data.weather[0].description;
  locationEl.innerText = `${data.name}, ${data.sys.country}`;
  feelsLike.innerText = Math.round(data.main.feels_like);
  humidityEl.innerText = `${data.main.humidity}%`;
  windEl.innerText = `${data.wind.speed} m/s`;
  dateTimeEl.innerText = new Date().toLocaleString();
  weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}