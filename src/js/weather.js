function initWeather() {
    const weatherDisplay = document.getElementById('weather-display');
    const apiKey = 'bbaf7c8aa13938bb5db62441287bff44'; // Replace with your key

    // Check if Geolocation is supported
    if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
                    .then(response => response.json())
                    .then(data => {
                        weatherDisplay.innerHTML = `
                            <p>${data.name}: ${data.weather[0].main}</p>
                            <p>Temperature: ${data.main.temp}°C</p>
                            <p>Humidity: ${data.main.humidity}%</p>
                            <p>Last Updated: 12:14 PM IST, Sep 25, 2025</p>
                        `;
                    })
                    .catch(error => {
                        weatherDisplay.innerHTML = '<p>Weather data unavailable. Check your API key.</p>';
                    });
            },
            (error) => {
                // Fallback to default city if location denied
                console.log('Geolocation denied; using default city.');
                fetchDefaultWeather(apiKey, weatherDisplay);
            }
        );
    } else {
        // Fallback if geolocation not supported
        fetchDefaultWeather(apiKey, weatherDisplay);
    }
}

function fetchDefaultWeather(apiKey, weatherDisplay) {
    const city = 'London'; // Default
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(response => response.json())
        .then(data => {
            weatherDisplay.innerHTML = `
                <p>${data.name}: ${data.weather[0].main}</p>
                <p>Temperature: ${data.main.temp}°C</p>
                <p>Humidity: ${data.main.humidity}%</p>
                <p>Last Updated: 12:14 PM IST, Sep 25, 2025</p>
            `;
        })
        .catch(error => {
            weatherDisplay.innerHTML = '<p>Weather data unavailable. Check your API key.</p>';
        });
}

document.addEventListener('DOMContentLoaded', initWeather);