export default class MarsAPI {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.baseUrl = 'https://api.nasa.gov/insight_weather/';
        this.weatherData = [];
    }

    async fetchWeather() {
        try {
            const response = await fetch(
                `${this.baseUrl}?api_key=${this.apiKey}&feedtype=json&ver=1.0`
            );

            if (!response.ok) throw new Error(`API Error: ${response.status}`);

            const data = await response.json();
            return this.processData(data);
        } catch (error) {
            console.error('failed to fetch Mars weather:', error);
            return [];
        }
    }

    processData(data) {
        const solKeys = data.sol_keys;

        this.weatherData = solKeys.map(sol => {
            const day = data[sol];
            return {
                sol: sol,
                date: day.First_UTC ? new Date(day.First_UTC).toDateString() : 'N/A',
                temp: day.AT ? Math.round(day.AT.av) : 'N/A', // Air Temp Average
                wind: day.HWS ? Math.round(day.HWS.av) : 'N/A', // Horizontal Wind Speed
                pressure: day.PRE ? Math.round(day.PRE.av) : 'N/A', // Pressure
                season: day.Season || 'N/A'
            };
        });

        return this.weatherData;
    }

    getLatestSol() {
        return this.weatherData[this.weatherData.length - 1];
    }
}