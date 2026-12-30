// 1. Connect JavaScript with HTML elements

let cityInput = document.getElementById("cityInput");
let searchButton = document.getElementById("searchButton");

let cityName = document.getElementById("cityName");
let temperature = document.getElementById("temperature");
let condition = document.getElementById("condition");

let humidity = document.getElementById("humidity");
let wind = document.getElementById("wind");
let message = document.getElementById("message");


// 2. What happens when Search is clicked?

searchButton.addEventListener("click", function() {

    let city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "Please enter a city!";
        return;
    }

    message.textContent = "Loading weather...";

    searchButton.disabled = true;

    cityName.textContent = "";
    temperature.textContent = "";
    condition.textContent = "";
    humidity.textContent = "--";
    wind.textContent = "--";


    // 3. Find the geographical location of the city

    let locationUrl =
        "https://geocoding-api.open-meteo.com/v1/search?name="
        + encodeURIComponent(city)
        + "&count=1&language=en&format=json";


    fetch(locationUrl)

        .then(response => response.json())

        .then(locationData => {

            if (!locationData.results || locationData.results.length === 0) {
                throw new Error("City not found!");
            }

            let location = locationData.results[0];

            let latitude = location.latitude;
            let longitude = location.longitude;


            // 4. Request weather information

            let weatherUrl =
                "https://api.open-meteo.com/v1/forecast?latitude="
                + latitude
                + "&longitude="
                + longitude
                + "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code";


            return fetch(weatherUrl)

                .then(response => response.json())

                .then(weatherData => {

                    // 5. Extract weather information

                    let current = weatherData.current;

                    let code = current.weather_code;

                    let description = "";


                    // 6. Convert weather codes into descriptions

                    if (code === 0) {
                        description = "Clear Sky ☀️";
                    }

                    else if (code === 1) {
                        description = "Mainly Clear 🌤️";
                    }

                    else if (code === 2) {
                        description = "Partly Cloudy ⛅";
                    }

                    else if (code === 3) {
                        description = "Overcast ☁️";
                    }

                    else if (code === 45 || code === 48) {
                        description = "Foggy 🌫️";
                    }

                    else if (code >= 51 && code <= 67) {
                        description = "Rainy 🌧️";
                    }

                    else if (code >= 71 && code <= 86) {
                        description = "Snowy ❄️";
                    }

                    else if (code >= 95 && code <= 99) {
                        description = "Thunderstorm ⛈️";
                    }

                    else {
                        description = "Weather information unavailable";
                    }


                    // 7. Display information on our webpage

                    cityName.textContent = location.name;

                    temperature.textContent =
                        current.temperature_2m + "°C";

                    condition.textContent = description;

                    humidity.textContent =
                        current.relative_humidity_2m + "%";

                    wind.textContent =
                        current.wind_speed_10m + " km/h";


                    message.textContent = "";

                });

        })


        // 8. Handle errors

        .catch(error => {

            message.textContent = error.message;

            console.log("Error:", error);

        })


        // 9. Enable Search button again

        .finally(() => {

            searchButton.disabled = false;

        });

});