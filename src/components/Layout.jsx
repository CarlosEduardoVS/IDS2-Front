import { Outlet, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Layout() {
  const { role, email, logout } = useAuth();
  const nav = useNavigate();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800">
        <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link className="font-semibold" to="/">BetterAnime</Link>
            <Link className="text-zinc-300 hover:text-white" to="/search">Buscar</Link>
            <Link className="text-zinc-300 hover:text-white" to="/my-list">Minha Lista</Link>
            {role === "ROLE_ADMIN" && (
              <Link className="text-zinc-300 hover:text-white" to="/admin/users">Admin</Link>
            )}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-zinc-400">{email} ({role})</span>
            <button
              className="px-3 py-1 rounded bg-zinc-800 hover:bg-zinc-700"
              onClick={() => { logout(); nav("/login"); }}
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
