# WeatherScope

A small React + Vite weather app. Search a city, get current conditions and a forecast via the OpenWeatherMap API.

## Demo

![WeatherScope demo](assets/demoWeather.gif)

## Setup

```bash
git clone https://github.com/<your-username>/WeatherScope.git
cd WeatherScope
npm install
```

### Get an API key

1. Sign up at [openweathermap.org](https://home.openweathermap.org/users/sign_up) (free).
2. Go to [API keys](https://home.openweathermap.org/api_keys) and copy your key.
3. Open `src/App.jsx` and replace `INSERT API KEY HERE` with your key.

> New keys can take a few minutes to activate.

## Run

```bash
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```