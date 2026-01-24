import { useState, useEffect } from "react";
import { useAuth } from "../../Auth/useAuth";
import { useNavigate, Link } from "react-router-dom";
import "../../assets/styles/global.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate("/admin");
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/admin");
    } catch (err) {
      if (err.response?.status === 401) {
        setError("❌ Credenciales incorrectas. Verifica tu correo y contraseña.");
      } else if (err.message === "Network Error") {
        setError("❌ No hay conexión con el servidor. Verifica que esté activo en http://localhost:8080");
      } else {
        setError(err.response?.data?.message || "❌ Error al iniciar sesión. Intenta de nuevo.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #5A0C28 0%, #9D2449 100%)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Elementos decorativos de fondo */}
      <div style={{
        position: "absolute",
        width: "500px",
        height: "500px",
        background: "rgba(212, 175, 55, 0.1)",
        borderRadius: "50%",
        top: "-150px",
        right: "-150px",
        filter: "blur(60px)"
      }}></div>
      <div style={{
        position: "absolute",
        width: "400px",
        height: "400px",
        background: "rgba(255, 255, 255, 0.05)",
        borderRadius: "50%",
        bottom: "-100px",
        left: "-100px",
        filter: "blur(50px)"
      }}></div>

      {/* Login Card */}
      <div style={{
        background: "rgba(255, 255, 255, 0.95)",
        borderRadius: "16px",
        padding: "40px",
        width: "100%",
        maxWidth: "420px",
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(255, 255, 255, 0.3)",
        position: "relative",
        zIndex: 1
      }}>
        {/* Logo y Título */}
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <img
            src="https://acuerdo286.org/wp-content/uploads/2025/01/cropped-cropped-RED_MEXICO_FINAL-logo-32x32.png"
            alt="Logo"
            style={{ width: "50px", height: "50px", marginBottom: "15px" }}
          />
          <h1 style={{
            fontSize: "1.8rem",
            color: "#5A0C28",
            margin: "0 0 5px",
            fontWeight: "800"
          }}>
            Red Educativa
          </h1>
          <p style={{ color: "#6b7280", fontSize: "0.9rem", margin: "0" }}>
            Panel de Administración
          </p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit}>
          {/* Email Input */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{
              display: "block",
              color: "#5A0C28",
              fontWeight: "600",
              marginBottom: "8px",
              fontSize: "0.9rem"
            }}>
              Correo Electrónico
            </label>
            <input
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "12px 15px",
                border: "1px solid rgba(90, 12, 40, 0.15)",
                borderRadius: "8px",
                fontSize: "1rem",
                fontFamily: "inherit",
                boxSizing: "border-box",
                transition: "all 0.3s",
                outline: "none",
                boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)"
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#D4AF37";
                e.target.style.boxShadow = "0 0 0 3px rgba(212, 175, 55, 0.15)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "rgba(90, 12, 40, 0.15)";
                e.target.style.boxShadow = "inset 0 1px 3px rgba(0,0,0,0.05)";
              }}
            />
          </div>

          {/* Password Input */}
          <div style={{ marginBottom: "25px" }}>
            <label style={{
              display: "block",
              color: "#5A0C28",
              fontWeight: "600",
              marginBottom: "8px",
              fontSize: "0.9rem"
            }}>
              Contraseña
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "12px 15px",
                border: "1px solid rgba(90, 12, 40, 0.15)",
                borderRadius: "8px",
                fontSize: "1rem",
                fontFamily: "inherit",
                boxSizing: "border-box",
                transition: "all 0.3s",
                outline: "none",
                boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)"
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#D4AF37";
                e.target.style.boxShadow = "0 0 0 3px rgba(212, 175, 55, 0.15)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "rgba(90, 12, 40, 0.15)";
                e.target.style.boxShadow = "inset 0 1px 3px rgba(0,0,0,0.05)";
              }}
            />
          </div>

          {/* Error Message */}
          {error && (
            <div style={{
              background: "#FEE2E2",
              border: "1px solid #FCA5A5",
              color: "#991B1B",
              padding: "12px 15px",
              borderRadius: "8px",
              marginBottom: "20px",
              fontSize: "0.9rem",
              display: "flex",
              alignItems: "center",
              gap: "10px"
            }}>
              <i className="fas fa-exclamation-circle"></i>
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              background: loading
                ? "#D4AF37CC"
                : "linear-gradient(135deg, #D4AF37 0%, #C19B2B 100%)",
              color: "#330404",
              border: "none",
              borderRadius: "8px",
              fontSize: "1rem",
              fontWeight: "700",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "all 0.3s",
              boxShadow: "0 4px 15px rgba(212, 175, 55, 0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px"
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 6px 20px rgba(212, 175, 55, 0.4)";
              }
            }}
            onMouseLeave={(e) => {
              if (!loading) {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 4px 15px rgba(212, 175, 55, 0.3)";
              }
            }}
          >
            {loading ? (
              <>
                <i className="fas fa-spinner fa-spin"></i>
                Iniciando sesión...
              </>
            ) : (
              <>
                <i className="fas fa-sign-in-alt"></i>
                Iniciar Sesión
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <div style={{
          textAlign: "center",
          marginTop: "25px",
          paddingTop: "20px",
          borderTop: "1px solid rgba(90, 12, 40, 0.1)",
          fontSize: "0.85rem",
          color: "#6b7280"
        }}>
          <p style={{ margin: "0 0 10px" }}>
            ¿Necesitas ayuda? Contacta al administrador
          </p>
          <Link to="/" style={{
            color: "#D4AF37",
            textDecoration: "none",
            fontWeight: "600",
            transition: "all 0.3s"
          }}
          onMouseEnter={(e) => e.target.style.opacity = "0.8"}
          onMouseLeave={(e) => e.target.style.opacity = "1"}>
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
