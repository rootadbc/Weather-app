# Weather App

A responsive weather application that returns current conditions and a multi-day forecast for any location, with a Celsius/Fahrenheit toggle. Built as part of [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-weather-app) JavaScript curriculum.

**Live demo:** [https://rootadbc.github.io/Weather-app/](https://rootadbc.github.io/Weather-app/)

## Features

- Location search with input validation and sanitization
- Current conditions and daily forecast
- °C / °F unit toggle
- Condition-based weather icons

## Tech Stack

JavaScript (ES modules, async/await), Webpack, [Visual Crossing Weather API](https://www.visualcrossing.com/weather-api/), Visual Crossing [Weather Icons](https://github.com/visualcrossing/WeatherIcons)

## Getting Started

    git clone [https://github.com/rootadbc/Weather-app.git](https://github.com/rootadbc/Weather-app.git)
    cd Weather-app
    npm install
    npm run dev

A free [Visual Crossing API key](https://www.visualcrossing.com/account/) is required. Add it where the app reads its configuration.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run publish` | Build and deploy to GitHub Pages |

***

Built by **rootadbc** · [GitHub](https://github.com/rootadbc) · [LinkedIn](https://www.linkedin.com/in/rootadbc) · [X](https://x.com/rootadbc)