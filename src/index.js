import "./styles.css";
import MarsAPI from './api.js';
import WeatherUI from './ui.js';

const API_KEY = 'PGKuwbZy8wg5UT2awCHRC4YFhgnQ2RhYYOkmMMY4';
const api = new MarsAPI(API_KEY);
const ui = new WeatherUI();

const initApp = async () => {
    await api.fetchWeather();

    const latestSol = api.getLatestSol();

    ui.render(latestSol);
};

initApp();