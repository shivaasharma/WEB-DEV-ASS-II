const apiKey = "e96290e634efe2a9b762b6aca2494ef8";   

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");
const historyList = document.getElementById("historyList");
const consoleLogs = document.getElementById("consoleLogs");

function logMessage(message) {
    console.log(message);
    consoleLogs.innerHTML += `<div>▶️ ${message}</div>`;
}

window.onload = function () {
    loadHistory();
};

searchBtn.addEventListener("click", function () {
    const city = cityInput.value.trim();
    if (city === "") {
        alert("Please enter a city name!");
        return;
    }
    fetchWeather(city);
});

async function fetchWeather(city) {

    consoleLogs.innerHTML = "";
    logMessage("Sync Start");

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        logMessage("Async Start fetching");

        const response = await fetch(url);

        logMessage("Promise.then (Microtask)");

        setTimeout(() => {
            logMessage("setTimeout (Macrotask)");
        }, 0);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        logMessage("Async Data received");

        displayWeather(data);
        saveToLocalStorage(city);

    } catch (error) {
        weatherResult.innerHTML = `<p class="error">City not found</p>`;
        logMessage("Error caught");
    }

    logMessage("Sync End");
}

function displayWeather(data) {
    weatherResult.innerHTML = `
        <table>
            <tr><td>City</td><td>${data.name}, ${data.sys.country}</td></tr>
            <tr><td>Temp</td><td>${data.main.temp} °C</td></tr>
            <tr><td>Weather</td><td>${data.weather[0].main}</td></tr>
            <tr><td>Humidity</td><td>${data.main.humidity}%</td></tr>
            <tr><td>Wind</td><td>${data.wind.speed} m/s</td></tr>
        </table>
    `;
}

function saveToLocalStorage(city) {
    let cities = JSON.parse(localStorage.getItem("cities")) || [];

    if (!cities.includes(city)) {
        cities.push(city);
        localStorage.setItem("cities", JSON.stringify(cities));
        loadHistory();
    }
}

function loadHistory() {
    historyList.innerHTML = "";
    let cities = JSON.parse(localStorage.getItem("cities")) || [];

    cities.forEach(city => {
        let span = document.createElement("span");
        span.textContent = city;
        span.onclick = () => fetchWeather(city);
        historyList.appendChild(span);
    });
}