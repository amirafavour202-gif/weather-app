const apikey = "af5e730202de0c5aa045beef882c3649"; // Replace with your OpenWeatherMap API key

async function getWeatherData(){
    const city = document.getElementById('cityInput').value;
    const result = document.getElementById('weatherResult');

    if(!city){
        result.innerHTML = "Please enter a city name.";
        return;
    }try{
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${"af5e730202de0c5aa045beef882c3649"}&units=metric`);
        if(!response.ok){
            throw new Error("City not found");
        }
        const data = await response.json();
        result.innerHTML = `
            <h3>${data.name}</h3>
            <p>Temperature: ${data.main.temp}°C</p>
            <p>Condition: ${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
        `;
    } catch (error) {
        result.innerHTML = `Error: ${error.message}`;
    }
}