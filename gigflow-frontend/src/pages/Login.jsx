import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../store/authSlice";
import { useNavigate, Link } from "react-router-dom";
import InputField from "../components/InputField";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector((s) => s.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(login(form));
    if (login.fulfilled.match(res)) navigate("/gigs");
  };

  return (
<div className="max-w-md mx-auto card p-6">
  <h1 className="text-2xl font-semibold mb-1">Welcome back</h1>
  <p className="text-sm text-muted mb-4">Sign in to manage your gigs.</p>
  {error && <p className="text-red-400 text-sm mb-2">{error}</p>}

  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
    <InputField
      label="Email"
      type="email"
      placeholder="you@example.com"
      value={form.email}
      onChange={(e) => setForm({ ...form, email: e.target.value })}
    />
    <InputField
      label="Password"
      type="password"
      placeholder="••••••••"
      value={form.password}
      onChange={(e) => setForm({ ...form, password: e.target.value })}
    />
    <button
      className="mt-2 bg-brand hover:bg-brand-700 text-white font-medium
                 py-2 rounded-md transition"
      disabled={status === "loading"}
    >
      {status === "loading" ? "Logging in..." : "Login"}
    </button>
  </form>
</div>

  );
}
