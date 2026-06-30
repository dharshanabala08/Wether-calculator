// Basic client-side weather fetch using OpenWeatherMap
// IMPORTANT: Replace 'YOUR_API_KEY' with your OpenWeatherMap API key.
const apiKey = 'YOUR_API_KEY';

async function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  if (!city) return alert('Please enter a city name');

  const cityNameEl = document.getElementById('cityName');
  const tempEl = document.getElementById('temp');
  const descEl = document.getElementById('desc');

  cityNameEl.textContent = 'Loading...';
  tempEl.textContent = '-- °C';
  descEl.textContent = '';

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('City not found');
    const data = await res.json();

    cityNameEl.textContent = `${data.name}${data.sys && data.sys.country ? ', ' + data.sys.country : ''}`;
    tempEl.textContent = `${Math.round(data.main.temp)} °C`;
    descEl.textContent = data.weather && data.weather[0] && data.weather[0].description ? data.weather[0].description : '';
  } catch (err) {
    cityNameEl.textContent = 'City not found';
    tempEl.textContent = '-- °C';
    descEl.textContent = '';
    console.error(err);
  }
}
