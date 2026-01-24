import { useState } from "react";
import { Link } from "react-router-dom";
import SharedHeader from "../../components/SharedHeader";
import SharedFooter from "../../components/SharedFooter";
import { crearContacto } from "../../api/contactos.service";
import "../../assets/styles/global.css";

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombreCompleto: "",
    email: "",
    telefono: "",
    asunto: "",
    mensaje: ""
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    // Validaciones especiales
    if (name === "telefono") {
      newValue = value.replace(/[^0-9]/g, "");
    }

    setFormData({
      ...formData,
      [name]: newValue
    });
  };

  const validateForm = () => {
    if (!formData.nombreCompleto.trim()) return "El nombre es requerido";
    if (!formData.email.trim()) return "El email es requerido";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return "Email inválido";
    if (!formData.telefono.trim()) return "El teléfono es requerido";
    if (!/^\d{7,15}$/.test(formData.telefono)) return "Teléfono inválido (7-15 dígitos)";
    if (!formData.asunto.trim()) return "El asunto es requerido";
    if (!formData.mensaje.trim()) return "El mensaje es requerido";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      await crearContacto(formData);
      setSuccess(true);
      setFormData({ nombreCompleto: "", email: "", telefono: "", asunto: "", mensaje: "" });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError("Error al enviar el mensaje. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SharedHeader />

      {/* CONTENIDO */}
      <section style={{ padding: "60px 20px", background: "#f6f8fb", flex: 1 }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h1 style={{ fontSize: "2.5rem", color: "var(--azul-oscuro)", marginBottom: "50px", textAlign: "center" }}>
            Contacto
          </h1>

          {success && (
            <div style={{
              background: "rgba(76, 175, 80, 0.1)",
              border: "2px solid #4CAF50",
              color: "#2e7d32",
              padding: "15px",
              borderRadius: "8px",
              marginBottom: "20px",
              textAlign: "center",
              fontWeight: "600"
            }}>
              <i className="fas fa-check-circle"></i> Mensaje enviado correctamente. Nos pondremos en contacto pronto.
            </div>
          )}

          {error && (
            <div style={{
              background: "rgba(244, 67, 54, 0.1)",
              border: "2px solid #f44336",
              color: "#c62828",
              padding: "15px",
              borderRadius: "8px",
              marginBottom: "20px",
              textAlign: "center",
              fontWeight: "600"
            }}>
              <i className="fas fa-exclamation-circle"></i> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{
            background: "white",
            padding: "40px",
            borderRadius: "12px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
          }}>
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", color: "var(--azul-oscuro)", fontWeight: "600", marginBottom: "8px" }}>
                Nombre Completo
              </label>
              <input
                type="text"
                name="nombreCompleto"
                value={formData.nombreCompleto}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "2px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "1rem",
                  boxSizing: "border-box",
                  transition: "border-color 0.3s"
                }}
                onFocus={(e) => e.target.style.borderColor = "var(--naranja)"}
                onBlur={(e) => e.target.style.borderColor = "#ddd"}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", color: "var(--azul-oscuro)", fontWeight: "600", marginBottom: "8px" }}>
                Correo Electrónico
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "2px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "1rem",
                  boxSizing: "border-box"
                }}
                onFocus={(e) => e.target.style.borderColor = "var(--naranja)"}
                onBlur={(e) => e.target.style.borderColor = "#ddd"}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", color: "var(--azul-oscuro)", fontWeight: "600", marginBottom: "8px" }}>
                Teléfono
              </label>
              <input
                type="tel"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "2px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "1rem",
                  boxSizing: "border-box"
                }}
                onFocus={(e) => e.target.style.borderColor = "var(--naranja)"}
                onBlur={(e) => e.target.style.borderColor = "#ddd"}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", color: "var(--azul-oscuro)", fontWeight: "600", marginBottom: "8px" }}>
                Asunto
              </label>
              <input
                type="text"
                name="asunto"
                value={formData.asunto}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "2px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "1rem",
                  boxSizing: "border-box"
                }}
                onFocus={(e) => e.target.style.borderColor = "var(--naranja)"}
                onBlur={(e) => e.target.style.borderColor = "#ddd"}
              />
            </div>

            <div style={{ marginBottom: "30px" }}>
              <label style={{ display: "block", color: "var(--azul-oscuro)", fontWeight: "600", marginBottom: "8px" }}>
                Mensaje
              </label>
              <textarea
                name="mensaje"
                value={formData.mensaje}
                onChange={handleChange}
                required
                rows="6"
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "2px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "1rem",
                  boxSizing: "border-box",
                  fontFamily: "inherit",
                  resize: "vertical"
                }}
                onFocus={(e) => e.target.style.borderColor = "var(--naranja)"}
                onBlur={(e) => e.target.style.borderColor = "#ddd"}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                background: "var(--azul-oscuro)",
                color: "white",
                padding: "14px",
                fontSize: "1rem",
                fontWeight: "700",
                border: "none",
                borderRadius: "6px",
                cursor: loading ? "not-allowed" : "pointer",
                transition: "all 0.3s",
                opacity: loading ? 0.6 : 1
              }}
              onMouseEnter={(e) => {
                if (!loading) e.currentTarget.style.background = "var(--naranja)";
              }}
              onMouseLeave={(e) => {
                if (!loading) e.currentTarget.style.background = "var(--azul-oscuro)";
              }}
            >
              {loading ? "Enviando..." : "Enviar Mensaje"}
            </button>
          </form>

          <div style={{ marginTop: "50px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px", textAlign: "center" }}>
            <div style={{ background: "white", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <i className="fas fa-phone" style={{ fontSize: "2rem", color: "var(--naranja)", marginBottom: "10px" }}></i>
              <h3 style={{ color: "var(--azul-oscuro)", marginBottom: "5px" }}>Teléfono</h3>
              <p style={{ color: "#666" }}>800 0440 189</p>
            </div>
            <div style={{ background: "white", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <i className="fas fa-envelope" style={{ fontSize: "2rem", color: "var(--naranja)", marginBottom: "10px" }}></i>
              <h3 style={{ color: "var(--azul-oscuro)", marginBottom: "5px" }}>Email</h3>
              <p style={{ color: "#666" }}>admin@rededucativamexico.org</p>
            </div>
            <div style={{ background: "white", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <i className="fas fa-map-marker-alt" style={{ fontSize: "2rem", color: "var(--naranja)", marginBottom: "10px" }}></i>
              <h3 style={{ color: "var(--azul-oscuro)", marginBottom: "5px" }}>Ubicación</h3>
              <p style={{ color: "#666" }}>Ciudad de México</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <SharedFooter />
    </div>
  );
}
