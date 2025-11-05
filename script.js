// -------------------------------
// 🌤️ Weather App JavaScript Code
// -------------------------------

// Step 1️⃣: Add event listener for the "Search" button click
// When the user clicks the button, the function will run.
document.getElementById("searchBtn").addEventListener("click", () => {
  // Get the city name typed by the user, and remove extra spaces
  const city = document.getElementById("cityField").value.trim();

  // If user entered a city name, fetch coordinates
  if (city) {
    getCoordinates(city);
  } 
  // Otherwise, show an error message
  else {
    showError("Please enter a city or place name");
  }
});


// Step 2️⃣: Map of weather codes → text descriptions
// These codes are provided by the Open-Meteo API and represent various weather conditions.
const weatherDescriptions = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Drizzle: Light",
  61: "Rain: Slight",
  63: "Rain: Moderate",
  65: "Rain: Heavy",
  80: "Rain showers: Slight",
  95: "Thunderstorm",
  99: "Thunderstorm: Heavy hail",
};



// Step 3️⃣: Function to get the coordinates (latitude & longitude) of the entered city
// Uses the Open-Meteo Geocoding API to convert a city name into coordinates.
async function getCoordinates(city) {
  // Clear any previous error messages before fetching new data
  showError("");

  try {
    // Send a GET request to the geocoding API
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    );

    // If API response is not successful (status not OK), throw an error
    if (!response.ok) {
      throw new Error("City not found");
    }

    // Convert the API response from JSON format to JavaScript object
    const data = await response.json();

    // If no results are found, throw a custom error
    if (!data.results || data.results.length === 0) {
      throw new Error("Location not found");
    }

    // Destructure useful information from the first search result
    const { latitude, longitude, name, country } = data.results[0];

    // Call the next function to get weather data for this location
    getWeather(latitude, longitude, name, country);
  } catch (error) {
    // Catch and show any errors (network issues, invalid city, etc.)
    showError(error.message);
  }
}


// Step 4️⃣: Function to fetch weather data using latitude & longitude
// Uses the Open-Meteo Forecast API to get current weather info.
async function getWeather(latitude, longitude, city, country) {
  try {
    // Send a GET request to the weather API
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );

    // If response fails, throw an error
    if (!response.ok) {
      throw new Error("Weather data not available");
    }

    // Parse the response JSON
    const data = await response.json();

    // Extract and display only the current weather section
    displayWeather(data.current_weather, city, country);
  } catch (error) {
    // Handle any issues during the fetch or data parsing
    showError(error.message);
  }
}


// Step 5️⃣: Function to update the webpage with the fetched weather data
function displayWeather(weather, city, country) {
  // Get references to HTML elements that will display weather info
  const weatherContainer = document.getElementById("weatherContainer");
  const cityHeader = document.getElementById("cityName");
  const temp = document.getElementById("temperature");
  const condition = document.getElementById("condition");
  const windSpeed = document.getElementById("windSpeed");

  // Use weather code from API to get human-readable description
  // If the code is not found in weatherDescriptions, show "Unknown Condition"
  const weatherCondition =
    weatherDescriptions[weather.weathercode] || "Unknown Condition";

  // Make sure the weather section is visible
  weatherContainer.style.display = "block";

  // Fill in the data in the respective elements
  cityHeader.textContent = `${city}, ${country}`;
  temp.textContent = `🌡 Temperature: ${weather.temperature}°C`;
  condition.textContent = `💬 Condition: ${weatherCondition}`;
  windSpeed.textContent = `🍃 Wind Speed: ${weather.windspeed} km/h`;
}


// Step 6️⃣: Function to display error messages on the screen
// Also hides the weather container to avoid confusion when errors occur.
function showError(message) {
  // Hide the weather section when showing an error
  const weatherContainer = document.getElementById("weatherContainer");
  weatherContainer.style.display = "none";

  // Show the error message in a paragraph or div with id="errorMessage"
  const errorPara = document.getElementById("errorMessage");
  errorPara.textContent = message;
}