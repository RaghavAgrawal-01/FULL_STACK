// let inputBox = document.getElementById("inp");
// let button = document.getElementById("btn");



const fakeWeather = {
    "mathura": {
        temp: 28,
        humidity: 40,
        wind: 5,
        condition: "Sunny",
        icon: "☀️"
    },
    "delhi": {
        temp: 22,
        humidity: 55,
        wind: 8,
        condition: "Cloudy",
        icon: "☁️"
    },
    "mumbai": {
        temp: 30,
        humidity: 70,
        wind: 12,
        condition: "Rainy",
        icon: "🌧️"
    }
};

function showWeather() {
    const city = document.getElementById("cityInput").value.toLowerCase();
    const card = document.getElementById("weatherCard");

    if (fakeWeather[city]) {
        let w = fakeWeather[city];
        card.innerHTML = `
            <h2>${city.toUpperCase()}</h2>
            <p style="font-size:50px">${w.icon}</p>
            <p><strong>${w.condition}</strong></p>
            <p>🌡 Temperature: ${w.temp}°C</p>
            <p>💧 Humidity: ${w.humidity}%</p>
            <p>🌬 Wind: ${w.wind} km/h</p>
        `;
    } else {
        card.innerHTML = "<p>City not available (no API used)</p>";
    }
}
