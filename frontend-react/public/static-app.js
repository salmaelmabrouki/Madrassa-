const e = React.createElement;

const dashboardData = {
  eleve: {
    title: "Dashboard Eleve",
    subtitle: "Suivi des cours, devoirs et progression.",
    stats: ["4 cours actifs", "2 devoirs a rendre", "86% progression"],
    actions: ["Voir mes cours", "Consulter mes notes", "Planning de la semaine"],
  },
  formateur: {
    title: "Dashboard Formateur",
    subtitle: "Gestion des classes, absences et contenus pedagogiques.",
    stats: ["6 classes", "128 eleves", "9 seances cette semaine"],
    actions: ["Mes classes", "Ajouter une seance", "Suivi des absences"],
  },
  comptable: {
    title: "Dashboard Comptable",
    subtitle: "Paiements, factures et situation financiere.",
    stats: ["24 factures", "18 paiements recus", "6 en attente"],
    actions: ["Creer facture", "Paiements", "Rapport financier"],
  },
  directeur: {
    title: "Dashboard Directeur",
    subtitle: "Vue globale sur l'activite de Madrassa+.",
    stats: ["312 eleves", "21 formateurs", "94% taux de presence"],
    actions: ["Statistiques", "Gestion pedagogique", "Rapports"],
  },
  admin: {
    title: "Dashboard Admin",
    subtitle: "Administration des comptes, roles et parametres.",
    stats: ["5 roles", "5 utilisateurs seedes", "Systeme actif"],
    actions: ["Utilisateurs", "Roles", "Parametres"],
  },
};

function LoginPage() {
  const [error, setError] = React.useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: form.get("email"),
        password: form.get("password"),
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      setError(result.message || "Invalid email or password.");
      return;
    }

    window.location.href = result.dashboard;
  }

  return e(
    "main",
    { className: "page-shell" },
    e(
      "section",
      { className: "login-card", "aria-label": "Login" },
      e("button", { className: "close-button", "aria-label": "Close" }, e("span", null)),
      e(
        "aside",
        { className: "art-panel", "aria-label": "Madrassa illustration" },
        e("img", { src: "/assets/login-reference-panel.png", alt: "" })
      ),
      e(
        "form",
        { className: "login-form", onSubmit: handleSubmit },
        e("h1", null, "Login"),
        e(
          "label",
          null,
          e("span", null, "Email"),
          e(
            "div",
            { className: "field field-active" },
            e("span", { className: "field-icon mail-icon" }),
            e("input", { name: "email", type: "email", autoComplete: "username" })
          )
        ),
        e(
          "label",
          null,
          e("span", null, "Password"),
          e(
            "div",
            { className: "field" },
            e("span", { className: "field-icon eye-icon" }),
            e("input", { name: "password", type: "password", autoComplete: "current-password" })
          )
        ),
        e("a", { className: "forgot-link", href: "/forgot-password" }, "Forgot Password?"),
        error ? e("p", { className: "login-error" }, error) : null,
        e("button", { className: "primary-button", type: "submit" }, "Log In"),
        e(
          "div",
          { className: "divider" },
          e("span"),
          e("p", null, "Or Continue With"),
          e("span")
        ),
        e(
          "div",
          { className: "social-row", "aria-label": "Social login options" },
          e("button", { type: "button", "aria-label": "Continue with Google", className: "google" }, "G"),
          e("button", { type: "button", "aria-label": "Continue with Facebook", className: "facebook" }, "f"),
          e("button", { type: "button", "aria-label": "Continue with Apple", className: "apple" }, "Apple")
        ),
        e(
          "p",
          { className: "signup-text" },
          "Don't have an account? ",
          e("a", { href: "/signup" }, "Sign Up here")
        )
      )
    )
  );
}

function DashboardPage({ role }) {
  if (role === "admin") {
    return e(AdminDashboard);
  }

  const data = dashboardData[role] || dashboardData.admin;

  return e(
    "main",
    { className: "dashboard-shell" },
    e(
      "nav",
      { className: "dashboard-nav" },
      e("strong", null, "Madrassa+"),
      e("a", { href: "/" }, "Logout")
    ),
    e(
      "section",
      { className: `dashboard dashboard-${role}` },
      e("p", { className: "role-pill" }, role),
      e("h1", null, data.title),
      e("span", { className: "dashboard-subtitle" }, data.subtitle),
      e(
        "div",
        { className: "dashboard-grid" },
        data.stats.map((stat) => e("article", { key: stat }, e("strong", null, stat), e("span", null, "Aujourd'hui")))
      ),
      e(
        "div",
        { className: "dashboard-actions" },
        data.actions.map((action) => e("button", { key: action, type: "button" }, action))
      )
    )
  );
}

function AdminDashboard() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [profileOpen, setProfileOpen] = React.useState(false);
  const roleStats = [
    ["Eleves", "248", "Active students"],
    ["Formateurs", "18", "Teaching staff"],
    ["Comptables", "3", "Finance team"],
    ["Directeurs", "2", "Management"],
    ["Admins", "5", "System access"],
  ];

  return e(
    "main",
    { className: `admin-shell ${menuOpen ? "menu-open" : ""}` },
    e(
      "aside",
      { className: "admin-side-menu", "aria-hidden": menuOpen ? "false" : "true" },
      e(
        "div",
        { className: "side-menu-head" },
        e("strong", null, "Madrassa", e("span", null, "+")),
        e("button", { type: "button", onClick: () => setMenuOpen(false), "aria-label": "Close menu" }, "x")
      ),
      e(
        "nav",
        null,
        e("a", { href: "/dashboard/admin" }, "Dashboard"),
        e("a", { href: "#users" }, "Users"),
        e("a", { href: "#classes" }, "Classes and courses"),
        e("a", { href: "#payments" }, "Payments"),
        e("a", { href: "#approvals" }, "Approvals"),
        e("a", { href: "#roles" }, "Roles and access"),
        e("a", { href: "/" }, "Logout")
      )
    ),
    menuOpen ? e("button", { className: "menu-backdrop", type: "button", onClick: () => setMenuOpen(false), "aria-label": "Close menu" }) : null,
    e(
      "section",
      { className: "admin-board" },
      e(
        "header",
        { className: "admin-header" },
        e(
          "div",
          { className: "admin-brand-row" },
          e("button", { className: "hamburger-button", type: "button", onClick: () => setMenuOpen(true), "aria-label": "Open side menu" }, e("span")),
          e("a", { className: "admin-logo", href: "/dashboard/admin" }, e("div", null, e("b", null, "Madrassa", e("span", null, "+")), e("small", null, "Admin Dashboard")))
        ),
        e(
          "div",
          { className: "admin-profile" },
          e("button", { type: "button", "aria-label": "Add user" }, "+"),
          e(
            "div",
            { className: "profile-menu-wrap" },
            e(
              "button",
              { className: "profile-trigger", type: "button", onClick: () => setProfileOpen(!profileOpen), "aria-label": "Open profile menu" },
              e("div", { className: "admin-avatar" }, "A"),
              e("div", null, e("b", null, "Admin Madrassa"), e("small", null, "Platform Director"))
            ),
            profileOpen
              ? e(
                  "div",
                  { className: "profile-modal" },
                  e("button", { type: "button" }, "Profil"),
                  e("a", { href: "/" }, "Logout")
                )
              : null
          ),
          e("label", null, e("span", null, "Search"), e("input", { type: "search", placeholder: "Search users, classes, payments ..." }))
        )
      ),
      e(
        "section",
        { className: "admin-hero" },
        e(
          "div",
          { className: "admin-date" },
          e("strong", null, "19"),
          e("span", null, "Tue,", e("br"), "December"),
          e("button", { type: "button" }, "Review tasks", e("i", null, "->"))
        ),
        e(
          "div",
          { className: "admin-welcome" },
          e("h1", null, "Welcome back, Admin"),
          e("p", null, "Manage users, classes, payments and platform access from one place.")
        )
      ),
      e(
        "section",
        { className: "admin-grid" },
        e(
          "article",
          { className: "admin-card users-card", id: "users" },
          e("div", { className: "admin-card-head" }, e("h2", null, "Users by role"), e("button", null, "Manage users")),
          e(
            "div",
            { className: "role-list" },
            roleStats.map(([label, value, note]) =>
              e("div", { key: label }, e("span", null, label), e("strong", null, value), e("small", null, note))
            )
          )
        ),
        e(
          "article",
          { className: "admin-card metric-card payments-card", id: "payments" },
          e("span", null, "Monthly revenue"),
          e("strong", null, "$ 16,073.49"),
          e("small", null, "+ 9.3% from last month"),
          e("div", { className: "soft-wave" })
        ),
        e(
          "article",
          { className: "admin-card metric-card attendance-card" },
          e("span", null, "Attendance today"),
          e("strong", null, "94%"),
          e("small", null, "289 present students"),
          e("div", { className: "attendance-ring" }, e("b", null, "94%"))
        ),
        e(
          "article",
          { className: "admin-card classes-card", id: "classes" },
          e("div", { className: "admin-card-head" }, e("h2", null, "Classes and courses"), e("button", null, "New class")),
          e(
            "div",
            { className: "class-table" },
            e("div", null, e("b", null, "Arabic A1"), e("span", null, "Formateur: Nadia"), e("strong", null, "32 eleves")),
            e("div", null, e("b", null, "Math Support"), e("span", null, "Formateur: Karim"), e("strong", null, "26 eleves")),
            e("div", null, e("b", null, "French B2"), e("span", null, "Formateur: Salma"), e("strong", null, "21 eleves"))
          )
        ),
        e(
          "article",
          { className: "admin-card approvals-card", id: "approvals" },
          e("div", { className: "admin-card-head" }, e("h2", null, "Pending approvals"), e("button", null, "View all")),
          e("ul", null,
            e("li", null, e("b", null, "7"), e("span", null, "new student accounts")),
            e("li", null, e("b", null, "4"), e("span", null, "payment confirmations")),
            e("li", null, e("b", null, "2"), e("span", null, "schedule changes"))
          )
        ),
        e(
          "article",
          { className: "admin-card system-access-card", id: "roles" },
          e("div", { className: "admin-card-head" }, e("h2", null, "System access"), e("button", null, "Roles")),
          e("p", null, "Control who can access dashboards and sensitive data."),
          e("div", { className: "access-buttons" },
            e("button", null, "Eleve"),
            e("button", null, "Formateur"),
            e("button", null, "Comptable"),
            e("button", null, "Directeur"),
            e("button", null, "Admin")
          )
        ),
        e(
          "article",
          { className: "admin-card activity-log-card" },
          e("div", { className: "admin-card-head" }, e("h2", null, "Recent activity"), e("button", null, "Today")),
          e("ol", null,
            e("li", null, e("span", null, "09:10"), e("b", null, "Admin created a formateur account")),
            e("li", null, e("span", null, "10:35"), e("b", null, "Comptable validated 4 payments")),
            e("li", null, e("span", null, "12:20"), e("b", null, "Directeur updated class planning")),
            e("li", null, e("span", null, "14:05"), e("b", null, "Eleve attendance imported"))
          )
        )
      )
    )
  );
}

const path = window.location.pathname;
const dashboardMatch = path.match(/^\/dashboard\/([^/]+)/);

ReactDOM.createRoot(document.getElementById("root")).render(
  dashboardMatch ? e(DashboardPage, { role: dashboardMatch[1] }) : e(LoginPage)
);
