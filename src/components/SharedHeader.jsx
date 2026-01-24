import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

export default function SharedHeader() {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const adminTheme = localStorage.getItem("admin-theme");
    const remTheme = localStorage.getItem("rem-dark");

    if (adminTheme === "dark" || remTheme === "1") {
      setIsDarkTheme(true);
      document.body.classList.add("dark-theme");
    }
  }, []);

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
    if (!isDarkTheme) {
      document.body.classList.add("dark-theme");
      localStorage.setItem("admin-theme", "dark");
      localStorage.setItem("rem-dark", "1");
    } else {
      document.body.classList.remove("dark-theme");
      localStorage.setItem("admin-theme", "light");
      localStorage.setItem("rem-dark", "0");
    }
  };

  const navItems = [
    { label: "Inicio", path: "/" },
    { label: "Nosotros", path: "/nosotros" },
    { label: "Oferta Educativa", path: "/oferta-educativa" },
    { label: "Ruta 286", path: "/ruta286" },
    { label: "Sucursales", path: "/sucursales" },
    { label: "Noticias", path: "/noticias" },
    { label: "Contacto", path: "/contacto" },
  ];

  const isActive = (path) => location.pathname === path;

  /* ===== ESTILO BASE BOTONES ===== */
  const actionButtonStyle = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "7px 16px",
    borderRadius: "999px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "0.85rem",
    transition: "all 0.25s ease",
    backdropFilter: "blur(4px)",
  };

  return (
    <header
      style={{
        background: "#ffffff",
        position: "sticky",
        top: 0,
        zIndex: 2000,
        boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
        borderBottom: "1px solid rgba(0,0,0,0.05)",
      }}
    >
      {/* TOP BAR */}
      <div
        style={{
          background: "var(--azul-oscuro)",
          color: "var(--blanco)",
          padding: "8px 0",
          fontSize: "0.85rem",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <i className="fas fa-phone-alt"></i> 800 0440 189 |{" "}
            <i className="fas fa-envelope"></i>{" "}
            admin@rededucativamexico.org
          </div>

          <div style={{ display: "flex", gap: "12px" }}>
            {/* BOTÓN TEMA */}
            <button
              onClick={toggleTheme}
              title="Cambiar tema"
              style={{
                ...actionButtonStyle,
                background: "rgba(255,255,255,0.18)",
                border: "1px solid rgba(255,255,255,0.35)",
                color: "white",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background =
                  "rgba(255,255,255,0.28)";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background =
                  "rgba(255,255,255,0.18)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <i
                className={`fas fa-${isDarkTheme ? "sun" : "moon"}`}
              ></i>
            </button>

            {/* BOTÓN ACCESO */}
            <Link to="/login" style={{ textDecoration: "none" }}>
              <button
                style={{
                  ...actionButtonStyle,
                  background:
                    "linear-gradient(135deg, #ff9f1c, #ffb347)",
                  border: "1px solid rgba(255,165,0,0.6)",
                  color: "#fff",
                  boxShadow: "0 4px 12px rgba(255,165,0,0.35)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(-1px)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 16px rgba(255,165,0,0.45)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(255,165,0,0.35)";
                }}
              >
                <i className="fas fa-user"></i> Acceso
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* MAIN HEADER */}
      <div style={{ background: "#ffffff" }}>
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "16px 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* LOGO */}
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              textDecoration: "none",
            }}
          >
            <img
              src="https://acuerdo286.org/wp-content/uploads/2025/01/cropped-cropped-RED_MEXICO_FINAL-logo-32x32.png"
              alt="Logo"
              style={{ width: "46px", height: "46px" }}
            />
            <div>
              <h1
                style={{
                  margin: 0,
                  fontSize: "1.4rem",
                  color: "var(--azul-oscuro)",
                }}
              >
                Red Educativa México
              </h1>
              <span
                style={{
                  fontSize: "0.85rem",
                  color: "var(--logo-teal)",
                }}
              >
                Calidad y Evaluación Educativa
              </span>
            </div>
          </Link>

          {/* NAV */}
          <nav style={{ display: "flex", gap: "22px" }}>
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                style={{
                  color: isActive(item.path)
                    ? "var(--naranja)"
                    : "var(--azul-oscuro)",
                  fontWeight: 600,
                  textDecoration: "none",
                  paddingBottom: "6px",
                  borderBottom: isActive(item.path)
                    ? "3px solid var(--naranja)"
                    : "3px solid transparent",
                  transition: "all 0.25s",
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
