import "./styles.css";
import MarsAPI from './api.js';
import WeatherUI from './ui.js';

const API_KEY = 'PGKuwbZy8wg5UT2awCHRC4YFhgnQ2RhYYOkmMMY4';
const api = new MarsAPI(API_KEY);
const ui = new WeatherUI();

let currentIndex = 0;
let allWeatherData = [];

const handlePrev = () => {
    if (currentIndex > 0) {
        currentIndex--;
        ui.render(allWeatherData[currentIndex]);
    } else {
        console.log('At the earliest available date');
    }
};

const handleNext = () => {
    if (currentIndex < allWeatherData.length - 1) {
        currentIndex++;
        ui.render(allWeatherData[currentIndex]);
    } else {
        console.log('At the latest available date');
    }
};

const initApp = async () => {
    ui.init({
        onPrev: handlePrev,
        onNext: handleNext
    });

    allWeatherData = await api.fetchWeather();

    if (allWeatherData.length > 0) {
        currentIndex = allWeatherData.length - 1;
        ui.render(allWeatherData[currentIndex]);
    } else {
        ui.render(null);
    }
};

initApp();