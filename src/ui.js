export default class WeatherUI {
    constructor() {
        this.appContainer = document.querySelector('#app');
        this.cardContainer = null;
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

    init({ onPrev, onNext }) {
        this.appContainer.innerHTML = '';
        this.appContainer.classList.add('app-shell');

        const prevBtn = this.createElement('button', 'nav-arrow', '<');
        prevBtn.addEventListener('click', onPrev);

        this.cardContainer = this.createElement('div', 'card-stage');

        const nextBtn = this.createElement('button', 'nav-arrow', '>');
        nextBtn.addEventListener('click', onNext);

        this.appContainer.append(prevBtn, this.cardContainer, nextBtn);
    }

    render(data) {
        this.cardContainer.textContent = '';

        if (!data) {
            const errorMsg = this.createElement('p', 'error', 'No Data.');
            this.cardContainer.appendChild(errorMsg);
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
        this.cardContainer.appendChild(card);
    }
}