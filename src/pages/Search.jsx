import { useState } from "react";
import { api } from "../api/http";
import MediaCard from "../components/MediaCard";

export default function Search() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("multi");
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState("");

  async function doSearch(e) {
    e.preventDefault();
    setMsg("");
    try {
      const { data } = await api.get("/api/tmdb/search", { params: { query, type, language: "pt-BR", page: 1 } });
      setItems(data.results || []);
    } catch (err) {
      setMsg(err?.response?.data?.message || "Erro ao buscar");
      console.error(err);
    }
  }

  async function add(item) {
    setMsg("");
    try {
      await api.post("/api/me/list", { tmdbId: item.tmdbId, mediaType: item.mediaType });
      setMsg("Adicionado!");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Erro ao adicionar");
    }
  }

  return (
    <div className="space-y-4">
      <form onSubmit={doSearch} className="flex gap-2">
        <input className="flex-1 px-3 py-2 rounded bg-zinc-900 border border-zinc-800 outline-none"
          value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Digite um título..." />
        <select className="px-3 py-2 rounded bg-zinc-900 border border-zinc-800"
          value={type} onChange={(e) => setType(e.target.value)}>
          <option value="multi">Multi</option>
          <option value="movie">Filmes</option>
          <option value="tv">Séries/TV</option>
        </select>
        <button className="px-4 py-2 rounded bg-emerald-600 hover:bg-emerald-500 font-medium">Buscar</button>
      </form>

      {msg && <div className="text-sm text-zinc-300">{msg}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((it) => (
          <MediaCard key={`${it.mediaType}-${it.tmdbId}`} item={it} actionLabel="Adicionar" onAction={() => add(it)} />
        ))}
      </div>
    </div>
  );
}
