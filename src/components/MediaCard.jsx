import { useState } from "react";
const IMG = "https://image.tmdb.org/t/p/w500";

export default function MediaCard({ item, actionLabel, onAction }) {
  const poster = item.posterPath ? `${IMG}${item.posterPath}` : "";
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden flex flex-col h-full">
      {poster ? (
        <img src={poster} alt={item.title} className="w-full h-72 object-cover" />
      ) : (
        <div className="w-full h-72 bg-zinc-800 flex items-center justify-center text-zinc-400">
          Sem imagem
        </div>
      )}

      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold leading-snug line-clamp-2">{item.title}</h3>
          <span className="text-xs text-zinc-400 shrink-0">{item.mediaType}</span>
        </div>

        <p className="text-sm text-zinc-400 line-clamp-1">
          <b>Original:</b> {item.originalTitle || "-"} • <b>Idioma:</b> {item.originalLanguage || "-"}
        </p>

        <p className="text-sm text-zinc-400">
          <b>Data:</b> {item.releaseDate || "-"}
        </p>

        <p className={`text-sm text-zinc-300 ${expanded ? "" : "line-clamp-4"}`}>
          {item.overview || "-"}
        </p>

        {item.overview && item.overview.length > 160 && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="self-start text-sm text-emerald-400 hover:text-emerald-300"
          >
            {expanded ? "Ver menos" : "Ver mais"}
          </button>
        )}

        {onAction && (
          <button
            onClick={onAction}
            className="mt-auto w-full px-3 py-2 rounded bg-emerald-600 hover:bg-emerald-500 text-sm font-medium"
          >
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );
}
