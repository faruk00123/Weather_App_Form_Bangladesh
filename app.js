const apiKey = "f535c6fa0ac16e126d4bba59d7e698c2";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const buttonBox = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
  const responce = await fetch(apiUrl + city + `,BD&appid=${apiKey}`)
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      document.querySelector(".city").innerHTML = data.name;
      document.querySelector(".temp").innerHTML =
        Math.floor(data.main.temp) - 2 + "°c";
      document.querySelector(".humidity").innerHTML = data.main.humidity + " %";
      document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

      const temp = Math.floor(data.main.temp) - 2;
      console.log(temp)

      if (temp <= 10) {
        weatherIcon.src = "images/snow.png";
      } else if (temp <= 16) {
        weatherIcon.src = "images/rain.png";
      } else if (temp <= 19) {
        weatherIcon.src = "images/clouds.png";
      } else if (temp <= 23) {
        weatherIcon.src = "images/drizzle.png";
      } else if (temp <= 28) {
        weatherIcon.src = "images/mist.png";
      } else {
        weatherIcon.src = "images/clear.png";
      }
    });
}

buttonBox.addEventListener("click", () => {
  let inputValue = searchBox.value;
  checkWeather(inputValue);
  console.log(inputValue);
});
