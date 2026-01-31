export default class WeatherUI {
    constructor() {
        this.container = document.querySelector('#app');
    }
    
    createElement(tag, className, text = '') {
        const element = document.createElement(tag);
        if (className) element.classList.add(className);
        if (text) element.textContent = text;
        return element;
    }

    createMetric(label, value, unit) {
        const metricDiv = this.createElement('div', 'metric');
    
        const labelSpan = this.createElement('span', 'label', label);
        const valueSpan = this.createElement('span', 'value', `${value} ${unit}`);
        
        metricDiv.append(labelSpan, valueSpan);
        return metricDiv;
    }

    render(data) {
        this.container.textContent = '';

        if (!data) {
            const errorMsg = this.createElement('p', 'error', 'No weather data available.');
            this.container.appendChild(errorMsg);
            return;
        }

        const card = this.createElement('div', 'mars-card');

        const header = this.createElement('div', 'card-header');
        const title = this.createElement('h2', null, `Sol ${data.sol}`);
        const date = this.createElement('p', 'date', data.date);
        header.append(title, date);

        const body = this.createElement('div', 'card-body');
        const tempMetric = this.createMetric('Temp', data.temp, '°C');
        const windMetric = this.createMetric('Wind', data.wind, 'm/s');
        const pressMetric = this.createMetric('Pressure', data.pressure, 'Pa');
        body.append(tempMetric, windMetric, pressMetric);

        const footer = this.createElement('div', 'card-footer');
        const season = this.createElement('p', null, `Season: ${data.season}`);
        footer.appendChild(season);

        card.append(header, body, footer);
        this.container.appendChild(card);
    }
}