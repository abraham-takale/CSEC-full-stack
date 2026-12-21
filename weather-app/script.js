const weatherForm = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");
const message = document.getElementById("message");

// Search weather when the form is submitted
weatherForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const city = cityInput.value.trim();

  if (!city) return;

  weatherResult.innerHTML = "";
  message.textContent = "Loading weather information...";

  try {
    // STEP 1: Get city coordinates
    const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const geoResponse = await fetch(geoURL);

    if (!geoResponse.ok) {
      throw new Error("Unable to find city.");
    }

    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found. Try another city.");
    }

    const location = geoData.results[0];

    const latitude = location.latitude;
    const longitude = location.longitude;

    // STEP 2: Get current weather
    const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,relative_humidity_2m,weather_code&timezone=auto`;

    const weatherResponse = await fetch(weatherURL);

    if (!weatherResponse.ok) {
      throw new Error("Unable to fetch weather data.");
    }

    const weatherData = await weatherResponse.json();

    const current = weatherData.current;

    // STEP 3: Display weather
    const weatherDescriptions = {
      0: "Clear sky ☀️",
      1: "Mainly clear 🌤️",
      2: "Partly cloudy ⛅",
      3: "Overcast ☁️",
      45: "Fog 🌫️",
      48: "Fog 🌫️",
      51: "Light drizzle 🌦️",
      53: "Moderate drizzle 🌦️",
      55: "Dense drizzle 🌧️",
      61: "Slight rain 🌧️",
      63: "Moderate rain 🌧️",
      65: "Heavy rain 🌧️",
      71: "Slight snowfall ❄️",
      80: "Rain showers 🌦️",
      81: "Rain showers 🌧️",
      82: "Heavy rain showers 🌧️",
      95: "Thunderstorm ⛈️",
    };

    const description =
      weatherDescriptions[current.weather_code] ||
      "Weather information unavailable";

    message.textContent = "";

    weatherResult.innerHTML = `
            <div class="weather-card">

                <h2>${location.name}, ${location.country}</h2>

                <div class="temperature">
                    ${current.temperature_2m}°C
                </div>

                <h3>${description}</h3>

                <p>
                    <strong>Wind Speed:</strong>
                    ${current.wind_speed_10m} km/h
                </p>

                <p>
                    <strong>Humidity:</strong>
                    ${current.relative_humidity_2m}%
                </p>

                <p>
                    <strong>Updated:</strong>
                    ${current.time.replace("T", " ")}
                </p>

            </div>
        `;
  } catch (error) {
    message.textContent = error.message;
  }
});
