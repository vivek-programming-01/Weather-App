
const form = document.querySelector("#searchForm");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    let city = document.querySelector("#cityInput").value.trim();

    if (!city) return;

    try {

        // Step 1: Get city coordinates
        let geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

        let geoResponse = await fetch(geoURL);
        let geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found");
        }

        let place = geoData.results[0];

        // Step 2: Call weather API
        let url = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m`;

        let response = await fetch(url);
        let data = await response.json();

        // Step 3: Display weather data
        document.querySelector("#cityName").innerText = place.name;

        document.querySelector("#temperature").innerText =
            data.current.temperature_2m + "°C";

        document.querySelector("#feelsLike").innerText =
            data.current.apparent_temperature + "°C";

        document.querySelector("#humidity").innerText =
            data.current.relative_humidity_2m + "%";

        document.querySelector("#wind").innerText =
            data.current.wind_speed_10m + " km/h";

        document.querySelector("#precipitation").innerText =
            data.current.precipitation + " mm";

        document.querySelector("#condition").innerText =
            "Weather code: " + data.current.weather_code;

        document.querySelector("#weatherIcon").innerText =
            data.current.is_day ? "☀️" : "🌙";

        document.querySelector("#weatherCard").hidden = false;

        document.querySelector("#message").innerText =
            "Weather loaded successfully!";

    }

    catch(error) {

        document.querySelector("#weatherCard").hidden = true;

        document.querySelector("#message").innerText =
            error.message;
    }

});
