import { useState } from "react";
import { Eye, Mail, X } from "lucide-react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:8000";

function LoginPage({ onLogin }) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch(`${apiUrl}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.message || "Invalid email or password.");
        return;
      }
      onLogin(result);
    } catch {
      setError("Could not reach the login service. Check that Docker services are running.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page-shell">
      <section className="login-card" aria-label="Login">
        <button className="close-button" aria-label="Close" type="button"><X size={30} strokeWidth={1.8} /></button>
        <aside className="art-panel" aria-label="Madrassa illustration">
          <img src="/assets/login-reference-panel.png" alt="" />
        </aside>
        <form className="login-form" onSubmit={handleSubmit}>
          <h1>Login</h1>
          <label>
            <span>Email</span>
            <div className="field field-active">
              <Mail size={21} strokeWidth={1.8} />
              <input name="email" type="text" autoComplete="username" required />
            </div>
          </label>
          <label>
            <span>Password</span>
            <div className="field">
              <Eye size={21} strokeWidth={1.8} />
              <input name="password" type="password" autoComplete="current-password" required />
            </div>
          </label>
          <a className="forgot-link" href="/forgot-password">Forgot Password?</a>
          {error && <p className="login-error" role="alert">{error}</p>}
          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? "Logging in…" : "Log In"}
          </button>
          <div className="divider"><span></span><p>Or Continue With</p><span></span></div>
          <div className="social-row" aria-label="Social login options">
            <button type="button" aria-label="Continue with Google" className="google">G</button>
            <button type="button" aria-label="Continue with Facebook" className="facebook">f</button>
            <button type="button" aria-label="Continue with Apple" className="apple">Apple</button>
          </div>
          <p className="signup-text">Don&apos;t have an account? <a href="/signup">Sign Up here</a></p>
        </form>
      </section>
    </main>
  );
}

const dashboardDetails = {
  eleve: ["Dashboard Eleve", "Suivi des cours, devoirs et progression.", ["4 cours actifs", "2 devoirs a rendre", "86% progression"]],
  formateur: ["Dashboard Formateur", "Gestion des classes, absences et contenus pedagogiques.", ["6 classes", "128 eleves", "9 seances cette semaine"]],
  comptable: ["Dashboard Comptable", "Paiements, factures et situation financiere.", ["24 factures", "18 paiements recus", "6 en attente"]],
  directeur: ["Dashboard Directeur", "Vue globale sur l'activite de Madrassa+.", ["312 eleves", "21 formateurs", "94% taux de presence"]],
  admin: ["Dashboard Admin", "Administration des comptes, roles et parametres.", ["5 roles", "5 utilisateurs seedes", "Systeme actif"]],
};

function DashboardPage({ user, onLogout }) {
  const role = user?.role || "admin";
  const [title, subtitle, stats] = dashboardDetails[role] || dashboardDetails.admin;

  return (
    <main className="dashboard-shell">
      <nav className="dashboard-nav">
        <strong>Madrassa+</strong>
        <button className="dashboard-logout" type="button" onClick={onLogout}>Log out</button>
      </nav>
      <section className={`dashboard dashboard-${role}`}>
        <p className="role-pill">{role}</p>
        <h1>{title}</h1>
        <span className="dashboard-subtitle">Welcome, {user?.name || "Admin"}. {subtitle}</span>
        <div className="dashboard-grid">
          {stats.map((stat) => <article key={stat}><strong>{stat}</strong><span>Overview</span></article>)}
        </div>
      </section>
    </main>
  );
}

function App() {
  const initialPath = window.location.pathname;
  const [path, setPath] = useState(initialPath);
  const [user, setUser] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem("madrassa-user") || "null"); }
    catch { return null; }
  });

  function handleLogin(result) {
    sessionStorage.setItem("madrassa-user", JSON.stringify(result.user));
    setUser(result.user);
    window.history.pushState({}, "", result.dashboard);
    setPath(result.dashboard);
  }

  function handleLogout() {
    sessionStorage.removeItem("madrassa-user");
    setUser(null);
    window.history.pushState({}, "", "/");
    setPath("/");
  }

  return path.startsWith("/dashboard/")
    ? <DashboardPage user={user} onLogout={handleLogout} />
    : <LoginPage onLogin={handleLogin} />;
}

createRoot(document.getElementById("root")).render(<App />);
