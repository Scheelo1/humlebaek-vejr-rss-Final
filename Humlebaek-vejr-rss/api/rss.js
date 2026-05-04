import express from "express";

const app = express();

app.get("/", async (req, res) => {
  const lat = 55.9618;
  const lon = 12.5341;

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,precipitation&timezone=Europe%2FCopenhagen`;

  const response = await fetch(url);
  const data = await response.json();
  const c = data.current;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Vejret i Humlebæk</title>
    <description>Aktuelt vejr i Humlebæk</description>
    <link>https://open-meteo.com/</link>

    <item>
      <title>${c.temperature_2m}°C i Humlebæk</title>
      <description>Temperatur: ${c.temperature_2m}°C. Vind: ${c.wind_speed_10m} km/t. Nedbør: ${c.precipitation} mm.</description>
      <pubDate>${new Date().toUTCString()}</pubDate>
      <guid>${c.time}</guid>
    </item>
  </channel>
</rss>`;

  res.setHeader("Content-Type", "application/rss+xml");
  res.send(xml);
});

export default app;