# Wether-calculator (Simple Weather App)

This repository contains a minimal static weather app that uses OpenWeatherMap to show current weather for a city.

How to use

1. Obtain an API key from OpenWeatherMap: https://openweathermap.org/api
2. Edit `script.js` and replace the placeholder `YOUR_API_KEY` with your API key.
3. The site is published from the `gh-pages` branch. If Pages is not yet enabled, go to the repository Settings → Pages and select the `gh-pages` branch (root) and save.
4. The site will be available at: `https://dharshanabala08.github.io/Wether-calculator`

Files added
- index.html — main page (you provided the HTML)
- styles.css — basic styling
- script.js — client-side fetch to OpenWeatherMap (replace API key)
- README.md — usage instructions
- .nojekyll — prevents GitHub Pages from processing with Jekyll

Security note
This example stores the API key in client-side JS which is visible to anyone. For production apps, put the key on a server-side component or use a proxy to keep it secret.
