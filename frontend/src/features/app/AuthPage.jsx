import { useState } from "react";
import { Alert, Button, Input } from "../../components/ui";
import ThemeToggle from "./ThemeToggle";
import { api } from "../../api";

export default function AuthPage({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ username: "", gmail: "", phone: "", password: "" });
  const [notice, setNotice] = useState(null);
  const [busy, setBusy] = useState(false);
  const isRegister = mode === "register";

  const bind = (name) => ({
    name,
    value: form[name],
    onChange: (e) => setForm((f) => ({ ...f, [name]: e.target.value })),
  });

  async function submit(event) {
    event.preventDefault();
    if (isRegister && new TextEncoder().encode(form.password).length > 72)
      return setNotice({ variant: "danger", text: "Password is too long (72 bytes max)." });
    setBusy(true);
    setNotice(null);
    try {
      if (isRegister) {
        await api.register(form);
        setMode("login");
        setForm((f) => ({ ...f, password: "" }));
        setNotice({ variant: "success", text: "Account created. Sign in." });
      } else {
        await api.login({ gmail: form.gmail, password: form.password });
        await onLogin();
      }
    } catch (e) {
      setNotice({ variant: "danger", text: e.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="app-auth">
      <ThemeToggle className="app-auth-theme" />
      <form onSubmit={submit} className="preview-form">
        <h1>{isRegister ? "Create developer account" : "Sign in to Accessly"}</h1>
        {notice && <Alert variant={notice.variant}>{notice.text}</Alert>}
        {isRegister && <Input label="Username" required autoComplete="username" {...bind("username")} />}
        <Input label="Email" type="email" required autoComplete="email" {...bind("gmail")} />
        {isRegister && <Input label="Phone" type="tel" autoComplete="tel" {...bind("phone")} />}
        <Input label="Password" type="password" required minLength={isRegister ? 8 : undefined} autoComplete={isRegister ? "new-password" : "current-password"} {...bind("password")} />
        <Button type="submit" loading={busy}>{isRegister ? "Create account" : "Sign in"}</Button>
        <Button variant="secondary" disabled={busy} onClick={() => { setMode(isRegister ? "login" : "register"); setNotice(null); }}>
          {isRegister ? "I already have an account" : "Create an account"}
        </Button>
      </form>
    </main>
  );
}
