import { useMemo, useState } from "react";
import { resorts } from "./resorts";

export function App() {
  const [city, setCity] = useState("All");
  const [maxPrice, setMaxPrice] = useState(150);
  const cities = useMemo(() => ["All", ...new Set(resorts.map((resort) => resort.city))], []);
  const visible = resorts.filter((resort) => (city === "All" || resort.city === city) && resort.price <= maxPrice);

  return <main>
    <header className="hero"><p className="eyebrow">INTERVIEW PRACTICE</p><h1>Find your perfect daycation</h1><p>Practice React state, TypeScript modeling, and URL-synced filters.</p></header>
    <section className="filters" aria-label="Resort filters">
      <label>City<select value={city} onChange={(event) => setCity(event.target.value)}>{cities.map((option) => <option key={option}>{option}</option>)}</select></label>
      <label>Maximum price: <strong>${maxPrice}</strong><input type="range" min="40" max="150" step="5" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} /></label>
    </section>
    <p className="summary">{visible.length} experiences found</p>
    <section className="grid" aria-live="polite">{visible.map((resort) => <article className="card" key={resort.id}><div className="image" aria-hidden="true">☀️</div><div className="body"><p className="city">{resort.city}</p><h2>{resort.name}</h2><p>⭐ {resort.rating} · {resort.amenities.join(" · ")}</p><p className="price">From <strong>${resort.price}</strong> per person</p></div></article>)}</section>
    {visible.length === 0 && <section className="empty"><h2>No daycations found</h2><p>Try another city or increase the maximum price.</p></section>}
  </main>;
}
