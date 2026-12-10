let current = null; // last weather result, kept so the toggle can redraw
let unit = "C"; // current unit: "C" or "F"

// Shortcut for document.querySelector
const $ = (s) => document.querySelector(s);

// Celsius to Fahrenheit
const toF = (c) => (c * 9) / 5 + 32;

// Maps the API's icon names to emoji
const ICONS = {
  "clear-day": "☀️",
  "clear-night": "🌙",
  "partly-cloudy-day": "⛅",
  "partly-cloudy-night": "☁️",
  cloudy: "☁️",
  fog: "🌫️",
  wind: "💨",
  rain: "🌧️",
  "showers-day": "🌦️",
  "showers-night": "🌧️",
  "thunder-rain": "⛈️",
  "thunder-showers-day": "⛈️",
  "thunder-showers-night": "⛈️",
  snow: "❄️",
  "snow-showers-day": "🌨️",
  "snow-showers-night": "🌨️",
  sleet: "🌨️",
  hail: "🌨️",
};
const iconOf = (name) => ICONS[name] ?? "🌡️"; // fallback for unknown names

// Converts and formats a Celsius value in the chosen unit
const fmt = (c) => `${Math.round(unit === "C" ? c : toF(c))}°`;
// Draws the weather. With data, it saves and draws it.
// With no data (toggle click), it redraws the saved one.
export function render(data) {
  if (data) current = data; // save new data
  if (!current) return; // nothing to draw yet

  $("#error").textContent = ""; // clear any old error

  // Pick the temperature in the chosen unit
  const t = unit === "C" ? current.tempC : toF(current.tempC);

  // Put the weather on the page
  $("#result").innerHTML = `
    <h2>${current.place}</h2>
    <div class="icon">${iconOf(current.icon)}</div>
    <div class="temp">${fmt(current.tempC)}<small>${unit}</small></div>
    <p class="cond">${current.conditions}</p>
    <div class="stats">
      <span>🤒 Feels ${fmt(current.feelsC)}</span>
      <span>💧 ${current.humidity}%</span>
      <span>💨 ${current.wind} km/h</span>
      <span>🔆 UV ${current.uv}</span>
      <span>🌅 ${current.sunrise}</span>
      <span>🌇 ${current.sunset}</span>
    </div>
    <div class="forecast">
      ${current.days
        .map(
          (d) => `
        <div><b>${d.day}</b><span>${iconOf(d.icon)}</span>
        <small>${fmt(d.maxC)} / ${fmt(d.minC)}</small></div>`,
        )
        .join("")}
    </div>`;

  // Store the icon on <body> so CSS can restyle the page
  document.body.dataset.weather = current.icon;
}

// "hidden" is true when the loader should be invisible
export const showLoading = (on) => ($("#loading").hidden = !on);
export const showError = (msg) => ($("#error").textContent = msg);

export function initUnitToggle() {
  $("#unit").addEventListener("click", () => {
    unit = unit === "C" ? "F" : "C";
    $("#unit").textContent = `°${unit}`;
    render();
  });
}
