const apiKey = "7ded7189e625c7d991c027372897e3bf";

async function getWeather() {
    const city = document.getElementById("city").value;
    if (!city) {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
            alert(data.message);
            return;
        }

        document.getElementById("city-name").textContent = `Weather in ${data.name}`;
        document.getElementById("temperature").textContent = `Temperature: ${data.main.temp}°C`;
        document.getElementById("weather-description").textContent = `Condition: ${data.weather[0].description}`;
        document.getElementById("humidity").textContent = `Humidity: ${data.main.humidity}%`;
        document.getElementById("wind-speed").textContent = `Wind Speed: ${data.wind.speed} m/s`;

        updateChart(data.main.temp, data.main.humidity, data.wind.speed);
    } catch (error) {
        console.error("Error fetching weather data:", error);
    }
}

function updateChart(temp, humidity, windSpeed) {
    const ctx = document.getElementById("weatherChart").getContext("2d");

    if (window.weatherChartInstance) {
        window.weatherChartInstance.destroy();
    }

    window.weatherChartInstance = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Temperature (°C)", "Humidity (%)", "Wind Speed (m/s)"],
            datasets: [{
                label: "Weather Data",
                data: [temp, humidity, windSpeed],
                backgroundColor: ["#ff6384", "#36a2eb", "#ffce56"]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}
