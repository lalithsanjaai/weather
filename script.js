const apiKey = 'b2c5b477f503ea54bffa1455a210ff49';  // Replace with your OpenWeatherMap API Key

function getWeather(cityName) {
    const city = cityName || document.getElementById('cityInput').value;
    const result = document.getElementById('result');

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => response.json())
    .then(data => {
        if (data.cod == 200) {
            const temp = data.main.temp;
            const weather = data.weather[0].main;

            let suggestion = "";

            if(weather == "Rain") {
                suggestion = "☔ Rainy weather! Indoor museums, cafes, and shopping are best.";
            } else if(temp >= 30) {
                suggestion = "😎 Hot & Sunny! Great for beaches, hill stations or evening strolls.";
            } else if(temp < 15) {
                suggestion = "🧣 Cold weather! Perfect for hot food, cozy stays, or indoor activities.";
            } else if(weather == "Clear") {
                suggestion = "🌞 Clear Sky! Ideal for sightseeing, nature trips, outdoor fun.";
            } else {
                suggestion = "Weather is moderate. Explore local culture & food.";
            }

            result.innerHTML = `
                <h2>Weather in ${city}</h2>
                <p>Temperature: ${temp}°C</p>
                <p>Condition: ${weather}</p>
                <h3>Trip Suggestion: ${suggestion}</h3>
            `;
        } else {
            result.innerHTML = `<p>City not found. Try again.</p>`;
        }
    })
    .catch(error => {
        result.innerHTML = `<p>Error fetching weather data.</p>`;
    });
}

function detectLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
            .then(response => response.json())
            .then(data => {
                getWeather(data.name);
            })
        }, () => {
            alert("Location access denied. Please enter city manually.");
        });
    } else {
        alert("Geolocation is not supported by your browser.");
    }
}
