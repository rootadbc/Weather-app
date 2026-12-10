let current = null; // last weather result, kept so the toggle can redraw
let unit = "C";     // current unit: "C" or "F"

// Shortcut for document.querySelector
const $ = (s) => document.querySelector(s);

// Celsius to Fahrenheit
const toF = (c) => (c * 9) / 5 + 32;

// Draws the weather. With data, it saves and draws it.
// With no data (toggle click), it redraws the saved one.
export function render(data) {
  if (data) current = data;  // save new data
  if (!current) return;      // nothing to draw yet

  $("#error").textContent = ""; // clear any old error

  // Pick the temperature in the chosen unit
  const t = unit === "C" ? current.tempC : toF(current.tempC);

  // Put the weather on the page
  $("#result").innerHTML = `
    <h2>${current.place}</h2>
    <p>${Math.round(t)}°${unit} · ${current.conditions}</p>
    <p>Humidity ${current.humidity}% · Wind ${current.wind} km/h</p>`;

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