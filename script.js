const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const message = document.getElementById("message");

// Search button event
searchBtn.addEventListener("click", function () {
    const city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "Please enter a city name!";
        return;
    }

    getWeather(city);
});

// Enter key event
cityInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        searchBtn.click();
    }
});

// Get weather information
async function getWeather(city) {
  message.textContent = "Loading weather information...";
  try {
    const url = `http://localhost:3000/api/weather?city=${encodeURIComponent(city)}`;
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("City not found. Try another city.");
      }
      if (response.status === 401) {
        throw new Error("Invalid or Inactive API key.");
      }
      throw new Error("Unable to fetch weather data.");
    }

    const data = await response.json();

    // Display weather details
    document.getElementById("cityName").textContent =
      data.name + ", " + data.sys.country;
    document.getElementById("date").textContent =
      new Date().toLocaleDateString();
    document.getElementById("temperature").textContent =
      Math.round(data.main.temp) + "°C";
    document.getElementById("weatherCondition").textContent =
      data.weather[0].description;
    document.getElementById("humidity").textContent =
      data.main.humidity + "%";
    document.getElementById("windSpeed").textContent =
      data.wind.speed + " m/s";
    document.getElementById("feelsLike").textContent =
      Math.round(data.main.feels_like) + "°C";

    // Display weather icon
    const iconCode = data.weather[0].icon;
    document.getElementById("weatherIcon").src =
      `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    document.getElementById("weatherIcon").alt =
      data.weather[0].description;

    message.textContent = "";
  } catch (error) {
    message.textContent = error.message;
  }
}