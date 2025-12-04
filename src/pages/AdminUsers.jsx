import { useEffect, useState } from "react";
import { api } from "../api/http";
import { Link } from "react-router-dom";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [msg, setMsg] = useState("");

  async function load() {
    const { data } = await api.get("/api/admin/users");
    setUsers(data || []);
  }

  useEffect(() => { load(); }, []);

  async function toggle(u) {
    setMsg("");
    try {
      await api.patch(`/api/admin/users/${u.id}/block`, { bloqueado: !u.bloqueado });
      load();
    } catch (err) {
      setMsg(err?.response?.data?.message || "Erro");
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Admin — Usuários</h2>
      {msg && <div className="text-sm text-zinc-300">{msg}</div>}

      <div className="space-y-2">
        {users.map((u) => (
          <div key={u.id} className="p-3 rounded border border-zinc-800 bg-zinc-900 flex items-center justify-between">
            <div className="space-y-1">
              <div className="font-medium">{u.email}</div>
              <div className="text-sm text-zinc-400">{u.role} • {u.bloqueado ? "BLOQUEADO" : "ATIVO"}</div>
              <Link className="text-sm text-emerald-400 hover:text-emerald-300" to={`/admin/users/${u.id}/list`}>
                Ver lista
              </Link>
            </div>

            <button onClick={() => toggle(u)}
              className="px-3 py-2 rounded bg-zinc-800 hover:bg-zinc-700 text-sm">
              {u.bloqueado ? "Desbloquear" : "Bloquear"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
