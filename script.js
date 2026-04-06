const API_KEY = "867a7577e0f305544cf899523930b425";

async function getWeather() {
  const city = document.getElementById("cityInput").value;

  if (!city) {
    alert("Please enter city name");
    return;
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    console.log(data);

    if (data.cod === "404") {
      alert("City not found ❌");
      return;
    }

    if (data.cod === 401 || data.cod === "401") {
      alert("API key invalid ❌");
      return;
    }

    const icon = data.weather[0].icon;

    document.getElementById("weatherData").innerHTML = `
      <h2>${data.name}</h2>
      <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
      <p>🌡 Temperature: ${data.main.temp}°C</p>
      <p>🌥 ${data.weather[0].description}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>🌬 Wind: ${data.wind.speed} m/s</p>
    `;
  } catch (error) {
    alert("Something went wrong ❌");
    console.log(error);
  }
}
function getLocationWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const apiKey = "867a7577e0f305544cf899523930b425";

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
      );

      const data = await response.json();

      console.log(data); // debug

      if (data.cod != 200) {
        alert("Location weather error ❌");
        return;
      }

      document.getElementById("weatherData").innerHTML = `
        <h2>${data.name}</h2>
        <p>🌡 ${data.main.temp}°C</p>
        <p>${data.weather[0].description}</p>
      `;
    });
  } else {
    alert("Geolocation not supported");
  }
}
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}