const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const apiKey = "616cc7066c5561549232e166a308c4a2";

const SubmitButton = document.querySelector(".submit-button");
const InputBar = document.querySelector(".search-bar input");
let errorMessage = document.querySelector(".error");
errorMessage.style.display = "none";
let TotalWeather = document.querySelector(".weather");

console.log(SubmitButton, InputBar);

async function weather() {
  const response = await fetch(`${apiUrl}${InputBar.value}&appid=${apiKey}`);
  if (response["status"] === 404) {
    errorMessage.style.display = "block";
    TotalWeather.style.display = "none";
  } else {
    document.querySelector(".error").style.display = "none";

    let data = await response.json();
    console.log(data);

    document.querySelector(".city").innerHTML = data.name;
    console.log(data.name);

    document.querySelector(".temp").innerHTML =
      Math.floor(data.main.temp) + `°F`;
    console.log(data.main.temp);

    document.querySelector(".humidity").innerHTML = data.main.humidity + `%`;
    console.log(data.main.humidity);

    document.querySelector(".windspeed").innerHTML = data.wind.speed + `km/h`;
    console.log(data.wind.speed);

    let weatherimg = document.querySelector(".weather-img-main");

    if (data.weather[0].main === "Clouds") {
      weatherimg.src = "Images/Cloudy.jpg";
    } else if (data.weather[0].main === "Clear") {
      weatherimg.src = "Images/Clear.png";
    } else if (data.weather[0].main === "Drizzle") {
      weatherimg.src = "Images/Drizzle.png";
    } else if (data.weather[0].main === "Mist") {
      weatherimg.src = "Images/Mist.png";
    } else if (data.weather[0].main === "Rain") {
      weatherimg.src = "Images/Rainy.png";
    } else if (data.weather[0].main === "Snow") {
      weatherimg.src = "Images/Snow.png";
    }

    document.querySelector(".weather").style.display = "block";
  }
}

SubmitButton.addEventListener("click", () => {
  weather();
});
