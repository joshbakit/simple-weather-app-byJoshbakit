const API_KEY = "5783ba00a352cafb9eab058f1d02df81";
const weatherCards = document.getElementById("weatherCards");
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");

const defaultCities2 = [
  "Manila",
  "Tokyo",
  "New York",
  "London",
  "Sydney",
  "Paris",
  "Dubai",
  "Toronto",
  "Moscow",
  "Singapore",
  "Seoul",
  "Bangkok",
  "Los Angeles",
  "Berlin",
  "Rome",
];

// Fetch weather by city
async function getWeather(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();
    return {
      city: data.name,
      temp: data.main.temp,
      weather: data.weather[0].main,
    };
  } catch (error) {
    console.error(error);
    alert("City not found!");
  }
}

// shuffle the cities and get random city selection
function getRandomCities(num) {
  const shuffledCity = [...defaultCities2].sort(() => 0.5 - Math.random());
  return shuffledCity.slice(0, num);
}

// Render city weather cards
async function renderDefaultCities() {
  const defaultCities = getRandomCities(5);
  weatherCards.innerHTML = "";

  for (let city of defaultCities) {
    const info = await getWeather(city);
    if (info) {
      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
        <h3>${info.city}</h3>
        <p>${info.temp}°C — ${info.weather}</p>
      `;
      weatherCards.appendChild(card);
    }
  }
}

// Search feature
searchBtn.addEventListener("click", async () => {
  const city = searchInput.value.trim();
  if (!city) return alert("Please enter a city name");
  weatherCards.innerHTML = ""; // clear previous results
  const info = await getWeather(city);
  if (info) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <h3>${info.city}</h3>
      <p>${info.temp}°C — ${info.weather}</p>
    `;
    weatherCards.appendChild(card);
  }
});

// Load default 5 cities on start
renderDefaultCities();
