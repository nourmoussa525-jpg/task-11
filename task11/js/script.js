// ========================================
// API KEY
// ========================================

// ضعي مفتاح OpenWeatherMap الخاص بك هنا
const API_KEY = "1e3e8f230b6064d27976e41163a82b77";


// ========================================
// HTML ELEMENTS
// ========================================

const cityInput = document.getElementById("cityInput");

const searchBtn = document.getElementById("searchBtn");

const errorMessage = document.getElementById("errorMessage");

const cityName = document.getElementById("cityName");

const countryName = document.getElementById("countryName");

const temperature = document.getElementById("temperature");

const description = document.getElementById("description");

const feelsLike = document.getElementById("feelsLike");

const humidity = document.getElementById("humidity");

const windSpeed = document.getElementById("windSpeed");

const pressure = document.getElementById("pressure");

const weatherIcon = document.getElementById("weatherIcon");


// ========================================
// SEARCH BUTTON
// ========================================

searchBtn.addEventListener("click", function () {

    const city = cityInput.value.trim();

    if (city === "") {

        showError("يرجى إدخال اسم المدينة أولاً");

        return;
    }

    getWeather(city);

});


// ========================================
// ENTER KEY
// ========================================

cityInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        const city = cityInput.value.trim();

        if (city === "") {

            showError("يرجى إدخال اسم المدينة أولاً");

            return;
        }

        getWeather(city);
    }

});


// ========================================
// GET WEATHER
// ========================================

async function getWeather(city) {

    hideError();


    // Loading
    searchBtn.disabled = true;

    searchBtn.innerHTML = `
        <i class="fa-solid fa-spinner fa-spin"></i>
        <span>جاري البحث</span>
    `;


    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=ar`;


    try {

        const response = await fetch(url);

        const data = await response.json();


        // City not found
        if (response.status === 404) {

            throw new Error(
                "لم يتم العثور على هذه المدينة، تأكدي من كتابة الاسم بشكل صحيح"
            );

        }


        // Invalid API Key
        if (response.status === 401) {

            throw new Error(
                "مفتاح API غير صحيح، تأكدي من وضع المفتاح داخل script.js"
            );

        }


        // Other errors
        if (!response.ok) {

            throw new Error(
                "حدث خطأ أثناء جلب بيانات الطقس"
            );

        }


        // Display weather
        displayWeather(data);


    } catch (error) {

        showError(error.message);

    }


    // Reset button
    searchBtn.disabled = false;

    searchBtn.innerHTML = `
        <i class="fa-solid fa-magnifying-glass"></i>
        <span>بحث</span>
    `;

}


// ========================================
// DISPLAY WEATHER
// ========================================

function displayWeather(data) {


    // City
    cityName.textContent = data.name;


    // Country
    countryName.textContent = data.sys.country;


    // Temperature
    temperature.textContent =
        Math.round(data.main.temp);


    // Weather description
    description.textContent =
        data.weather[0].description;


    // Feels like
    feelsLike.textContent =
        `${Math.round(data.main.feels_like)} °C`;


    // Humidity
    humidity.textContent =
        `${data.main.humidity} %`;


    // Wind speed
    const windInKm =
        data.wind.speed * 3.6;

    windSpeed.textContent =
        `${Math.round(windInKm)} km/h`;


    // Pressure
    pressure.textContent =
        `${data.main.pressure} hPa`;


    // Weather icon
    changeWeatherIcon(
        data.weather[0].main
    );

}


// ========================================
// CHANGE WEATHER ICON
// ========================================

function changeWeatherIcon(weather) {

    let icon;


    switch (weather) {


        case "Clear":

            icon =
                "fa-solid fa-sun";

            break;


        case "Clouds":

            icon =
                "fa-solid fa-cloud";

            break;


        case "Rain":

            icon =
                "fa-solid fa-cloud-rain";

            break;


        case "Drizzle":

            icon =
                "fa-solid fa-cloud-showers-heavy";

            break;


        case "Thunderstorm":

            icon =
                "fa-solid fa-cloud-bolt";

            break;


        case "Snow":

            icon =
                "fa-solid fa-snowflake";

            break;


        case "Mist":

        case "Smoke":

        case "Haze":

        case "Dust":

        case "Fog":

        case "Sand":

        case "Ash":

        case "Squall":

        case "Tornado":

            icon =
                "fa-solid fa-smog";

            break;


        default:

            icon =
                "fa-solid fa-cloud-sun";

    }


    weatherIcon.innerHTML =
        `<i class="${icon}"></i>`;

}


// ========================================
// SHOW ERROR
// ========================================

function showError(message) {

    errorMessage.textContent = message;

    errorMessage.style.display = "block";

}


// ========================================
// HIDE ERROR
// ========================================

function hideError() {

    errorMessage.style.display = "none";

}