import { useState } from "react";
import { api } from "../api/http";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("admin@admin.com");
  const [password, setPassword] = useState("admin123");
  const [mode, setMode] = useState("login");
  const [msg, setMsg] = useState("");

  const auth = useAuth();
  const nav = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setMsg("");

    try {
      const url = mode === "login" ? "/auth/login" : "/auth/register";
      const { data } = await api.post(url, { email, password });
      auth.login(data);
      nav("/search");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Falha");
      console.error(err);
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center px-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm rounded-xl border border-zinc-800 bg-zinc-900 p-6 space-y-4">
        <h1 className="text-xl font-semibold">{mode === "login" ? "Login" : "Cadastro"}</h1>

        <input className="w-full px-3 py-2 rounded bg-zinc-800 outline-none"
          value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email" />
        <input className="w-full px-3 py-2 rounded bg-zinc-800 outline-none"
          value={password} onChange={(e) => setPassword(e.target.value)} placeholder="senha" type="password" />

        {msg && <div className="text-sm text-red-300">{msg}</div>}

        <button className="w-full px-3 py-2 rounded bg-emerald-600 hover:bg-emerald-500 font-medium">
          {mode === "login" ? "Entrar" : "Cadastrar"}
        </button>

        <button type="button"
          className="w-full px-3 py-2 rounded bg-zinc-800 hover:bg-zinc-700 text-sm"
          onClick={() => setMode(mode === "login" ? "register" : "login")}
        >
          {mode === "login" ? "Criar conta" : "Já tenho conta"}
        </button>
      </form>
    </div>
  );
}
