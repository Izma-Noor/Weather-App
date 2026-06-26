function getWeather()
{
    let city = document.getElementById("city").value;

    if(city == "")
    {
        alert("Please enter a city name!");
        return;
    }

    let apiKey = "20a526098385f6b30de31c2e9f4f4d10";

    let url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
    .then(response => response.json())
    .then(data => {

        if(data.cod == "404")
        {
            document.getElementById("result").innerHTML =
            "❌ City Not Found!";
            return;
        }

        document.getElementById("result").innerHTML =
        `
        🌍 <b>City:</b> ${data.name}<br><br>

        🌡️ <b>Temperature:</b> ${data.main.temp} °C<br><br>

        🤗 <b>Feels Like:</b> ${data.main.feels_like} °C<br><br>

        💧 <b>Humidity:</b> ${data.main.humidity}%<br><br>

        💨 <b>Wind Speed:</b> ${data.wind.speed} m/s<br><br>

        ☁️ <b>Weather:</b> ${data.weather[0].main}
        `;
    });
}

function clearWeather()
{
    document.getElementById("city").value = "";
    document.getElementById("result").innerHTML =
    "Weather will appear here";
}