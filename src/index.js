const API_KEY = "149dffac7aa7adcb91065bda21482e99";

const cityNameInput = document.getElementById("cityName");
const cityIdInput = document.getElementById("cityId");

const byNameRadio = document.getElementById("byName");
const byIdRadio = document.getElementById("byId");

const temperatureField = document.getElementById("temperature");
const windField = document.getElementById("wind");
const humidityField = document.getElementById("humidity");

byNameRadio.addEventListener("change", () => {
    cityNameInput.disabled = false;
    cityIdInput.disabled = true;
    cityIdInput.value = "";
});

byIdRadio.addEventListener("change", () => {
    cityIdInput.disabled = false;
    cityNameInput.disabled = true;
    cityNameInput.value = "";
});

document.getElementById("weatherBtn").addEventListener("click", async () => {

    let url = "";

    if (byNameRadio.checked) {
        const city = cityNameInput.value.trim();

        if (city === "") {
            alert("Enter city name");
            return;
        }

        url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    }
    else {
        const id = cityIdInput.value.trim();

        if (id === "") {
            alert("Enter city ID");
            return;
        }

        url = `https://api.openweathermap.org/data/2.5/weather?id=${id}&appid=${API_KEY}&units=metric`;
    }

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        console.log(data);

        temperatureField.textContent = data.main.temp + " °C";
        windField.textContent = data.wind.speed + " m/s";
        humidityField.textContent = data.main.humidity + " %";

    }
    catch (error) {
        alert(error.message);
    }
});

document.getElementById("cancelBtn").addEventListener("click", () => {

    cityNameInput.value = "";
    cityIdInput.value = "";

    temperatureField.textContent = "---";
    windField.textContent = "---";
    humidityField.textContent = "---";

});