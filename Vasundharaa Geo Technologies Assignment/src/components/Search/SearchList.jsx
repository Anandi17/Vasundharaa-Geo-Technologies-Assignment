import { useState } from "react";

const names = ["Anand", "Sneha", "Rahul", "Priya", "Kiran", "Ananya"];

export default function SearchList() {
  const [query, setQuery] = useState("");

  const highlight = (text) => {
    if (!query) return text;
    const parts = text.split(new RegExp(`(${query})`, "gi"));
    return parts.map((p, i) =>
      p.toLowerCase() === query.toLowerCase()
        ? <b key={i} className="text-blue-600">{p}</b>
        : p
    );
  };

  const filtered = names.filter(n => n.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="p-4 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-2">Live Search</h2>
      <input className="border p-1 w-full mb-2"
        placeholder="Search name..."
        onChange={e => setQuery(e.target.value)} />

      <p className="text-sm mb-1">Results: {filtered.length}</p>

      {filtered.length === 0 ? <p>No matches found</p> :
        filtered.map((n, i) => <p key={i}>{highlight(n)}</p>)}
    </div>
  );
}
