import { fetchWeather } from "./api.js";
import { saveCity, loadCity } from "./storage.js";

const form = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const weatherCard = document.getElementById("weather");
const loading = document.getElementById("loading");
const errorBox = document.getElementById("error");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const icon = document.getElementById("weatherIcon");

async function displayWeather(city) {
  try {
    errorBox.classList.add("hidden");
    loading.classList.remove("hidden");
    weatherCard.classList.add("hidden");

    const data = await fetchWeather(city);

    cityName.textContent = data.city;
    temperature.textContent = data.temperature;
    description.textContent = data.description;
    humidity.textContent = data.humidity;
    wind.textContent = data.wind;
    icon.src = data.icon;

    weatherCard.classList.remove("hidden");
    saveCity(city);
  } catch (error) {
    errorBox.textContent = error.message;
    errorBox.classList.remove("hidden");
  } finally {
    loading.classList.add("hidden");
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city) {
    displayWeather(city);
  }
});

const savedCity = loadCity();
if (savedCity) {
  displayWeather(savedCity);
}
