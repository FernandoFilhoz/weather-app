const input = document.getElementById("city-input");
const btn = document.getElementById("btn");
const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const condition = document.getElementById("condition");
const error = document.getElementById("error");

btn.addEventListener("click", searchCity);

async function searchCity(event) {
    event.preventDefault();

    const city = input.value.trim();

    if (city === "") {
        error.textContent = "Digite uma cidade.";
        return;
    }

    error.textContent = "";

    try {

        const API_KEY = "SUA_API_KEY";

        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&lang=pt`
        );


        if (!response.ok) {
            throw new Error("Cidade não encontrada.");
        }

        const data = await response.json();

        showWeather(data);

    } catch (err) {

        error.textContent = err.message;

    }

    input.value = ''
}

function showWeather(data) {

    cityName.textContent = data.location.name;

    temperature.textContent =
        `🌡️ Temperatura: ${data.current.temp_c} °C`;

    humidity.textContent =
        `💧 Umidade: ${data.current.humidity}%`;

    wind.textContent =
        `🌬️ Vento: ${data.current.wind_kph} km/h`;

    condition.textContent =
        `☁️ ${data.current.condition.text}`;

}

