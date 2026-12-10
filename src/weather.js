const KEY = "4T7DASMM4QWGLUYXGHNW8T746";

// export - lets other files import this function
export async function getWeather(location) {
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(location)}?unitGroup=metric&key=${KEY}&contentType=json`;

  let res;
  try {
    res = await fetch(url);
  } catch {
    // fetch itself failed: offline, blocked, etc.
    throw new Error("Network problem. Check your connection and try again.");
  }

  if (!res.ok) {
    console.error(res.status, await res.text()); // keep the raw detail for debugging
    const messages = {
      400: "We couldn't find that place. Try a city and country, like \"Abuja, Nigeria\".",
      401: "There's a problem with the API key.",
      429: "Too many requests today. Please try again later.",
    };
    throw new Error(messages[res.status] ?? "Something went wrong. Please try again.");
  }

  return res.json();
}

// Pulls out the relevant data from the API response
export function processWeather(data) {
  const now = data.currentConditions;
  return {
    place: data.resolvedAddress,
    conditions: now.conditions,
    icon: now.icon,                 // e.g. "rain", "clear-night"
    tempC: now.temp,
    feelsC: now.feelslike,
    humidity: now.humidity,
    wind: now.windspeed,
    uv: now.uvindex,
    sunrise: now.sunrise.slice(0, 5), // "06:32:10" -> "06:32"
    sunset: now.sunset.slice(0, 5),
    description: data.description,
    // next 5 days (skip today at index 0)
    days: data.days.slice(1, 6).map((d) => ({
      day: new Date(d.datetime).toLocaleDateString("en", { weekday: "short" }),
      icon: d.icon,
      maxC: d.tempmax,
      minC: d.tempmin,
    })),
  };
}
