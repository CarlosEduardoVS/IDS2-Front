import { useEffect, useState } from "react";
import { api } from "../api/http";
import MediaCard from "../components/MediaCard";

export default function MyList() {
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState("");

  // controle do editor
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState("");

  async function load() {
    const { data } = await api.get("/api/me/list");
    setItems(data || []);
  }

  useEffect(() => { load(); }, []);

  async function remove(entryId) {
    setMsg("");
    try {
      await api.delete(`/api/me/list/${entryId}`);
      setMsg("Removido!");
      // se estava editando esse item, fecha editor
      if (editingId === entryId) {
        setEditingId(null);
        setDraft("");
      }
      load();
    } catch (err) {
      setMsg(err?.response?.data?.message || "Erro ao remover");
    }
  }

  async function saveComment(entryId, comment) {
    setMsg("");
    try {
      const { data } = await api.patch(`/api/me/list/${entryId}`, { comment });
      // atualiza só esse item localmente (sem reload)
      setItems((prev) => prev.map((x) => (x.entryId === entryId ? data : x)));
      setMsg("Comentário salvo!");
      setEditingId(null);
      setDraft("");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Erro ao salvar comentário");
    }
  }

  function startEdit(it) {
    setEditingId(it.entryId);
    setDraft(it.comment || "");
    setMsg("");
  }

  function cancelEdit() {
    setEditingId(null);
    setDraft("");
    setMsg("");
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Minha Lista</h2>
      {msg && <div className="text-sm text-zinc-300">{msg}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
        {items.map((it) => {
          const isEditing = editingId === it.entryId;

          return (
            <div key={it.entryId} className="flex flex-col gap-2">
              <MediaCard
                item={it}
                actionLabel="Remover"
                onAction={() => remove(it.entryId)}
              />

              {/* Mostra comentário atual (visualização) */}
              {!isEditing && (
                <div className="rounded border border-zinc-800 bg-zinc-900 p-3">
                  <div className="text-sm text-zinc-300 whitespace-pre-wrap min-h-10">
                    {it.comment?.trim() ? it.comment : <span className="text-zinc-500">Sem comentário</span>}
                  </div>

                  <div className="mt-3 flex gap-2">
                    <button
                      className="flex-1 px-3 py-2 rounded bg-zinc-800 hover:bg-zinc-700 text-sm font-medium"
                      onClick={() => startEdit(it)}
                    >
                      {it.comment?.trim() ? "Editar" : "Adicionar comentário"}
                    </button>

                    {it.comment?.trim() && (
                      <button
                        className="px-3 py-2 rounded bg-red-700 hover:bg-red-600 text-sm font-medium"
                        onClick={() => saveComment(it.entryId, "")}
                      >
                        Apagar
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Editor */}
              {isEditing && (
                <div className="rounded border border-zinc-800 bg-zinc-900 p-3">
                  <textarea
                    className="w-full p-2 rounded bg-zinc-950 border border-zinc-800 text-sm min-h-[100px]"
                    placeholder="Escreva seu comentário..."
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                  />

                  <div className="mt-3 flex gap-2">
                    <button
                      className="flex-1 px-3 py-2 rounded bg-sky-600 hover:bg-sky-500 text-sm font-medium"
                      onClick={() => saveComment(it.entryId, draft)}
                    >
                      Salvar
                    </button>

                    <button
                      className="px-3 py-2 rounded bg-zinc-800 hover:bg-zinc-700 text-sm font-medium"
                      onClick={cancelEdit}
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
