const apiKey = "2f4aa3ef1a2142f19b4162534261801";

document.getElementById("btn").addEventListener("click", getWeather);

function getWeather() {
    const city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter city name");
        return;
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                document.getElementById("output").innerHTML = "❌ City not found";
                return;
            }

            document.getElementById("output").innerHTML = `
                📍 ${data.location.name}, ${data.location.country} <br>
                🌡 Temperature: ${data.current.temp_c} °C <br>
                🌤 Condition: ${data.current.condition.text}
            `;
        })
        .catch(() => {
            document.getElementById("output").innerHTML = "⚠️ Error fetching data";
        });
}
