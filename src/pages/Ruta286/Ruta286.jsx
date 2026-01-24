import { Link } from "react-router-dom";
import SharedHeader from "../../components/SharedHeader";
import SharedFooter from "../../components/SharedFooter";
import "../../assets/styles/global.css";

export default function Ruta286() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SharedHeader />

      {/* CONTENIDO */}
      <section style={{ padding: "60px 20px", background: "#f6f8fb", flex: 1 }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h1 style={{ fontSize: "2.5rem", color: "var(--azul-oscuro)", marginBottom: "30px", textAlign: "center" }}>
            Ruta 286 - Acuerdos de Homologación
          </h1>

          <div style={{ background: "white", padding: "40px", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", marginBottom: "40px" }}>
            <h2 style={{ color: "var(--naranja)", marginBottom: "20px", fontSize: "1.6rem" }}>
              <i className="fas fa-graduation-cap"></i> ¿Qué es la Ruta 286?
            </h2>
            <p style={{ fontSize: "1.1rem", lineHeight: 1.8, color: "#555" }}>
              La Ruta 286 es un mecanismo de reconocimiento académico que permite la homologación de estudios realizados en instituciones educativas del extranjero. 
              A través de este acuerdo, los estudiantes pueden validar sus créditos y competencias en programas nacionales, facilitando la continuidad de sus estudios y la inserción laboral.
            </p>
          </div>

          <div style={{ background: "white", padding: "40px", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", marginBottom: "40px" }}>
            <h2 style={{ color: "var(--azul-oscuro)", marginBottom: "30px", fontSize: "1.6rem" }}>
              Beneficios Principales
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "25px" }}>
              {[
                {
                  icon: "check-circle",
                  title: "Reconocimiento Académico",
                  desc: "Validez oficial de tus estudios previos"
                },
                {
                  icon: "fast-forward",
                  title: "Avance Acelerado",
                  desc: "Continúa tus estudios sin repetir cursos"
                },
                {
                  icon: "globe",
                  title: "Movilidad Internacional",
                  desc: "Facilita el intercambio académico"
                },
                {
                  icon: "certificate",
                  title: "Certificación Oficial",
                  desc: "Documento oficial de homologación"
                },
                {
                  icon: "briefcase",
                  title: "Oportunidades Laborales",
                  desc: "Acceso a mejores oportunidades"
                },
                {
                  icon: "handshake",
                  title: "Red de Instituciones",
                  desc: "Colaboración con instituciones de calidad"
                }
              ].map((item, idx) => (
                <div key={idx} style={{
                  padding: "25px",
                  background: "#f9f9f9",
                  borderRadius: "8px",
                  borderLeft: "4px solid var(--naranja)",
                  transition: "transform 0.3s"
                }}>
                  <i className={`fas fa-${item.icon}`} style={{ fontSize: "2rem", color: "var(--naranja)", marginBottom: "15px" }}></i>
                  <h3 style={{ color: "var(--azul-oscuro)", marginBottom: "10px" }}>{item.title}</h3>
                  <p style={{ color: "#666", fontSize: "0.95rem", margin: 0 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: "white", padding: "40px", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", marginBottom: "40px" }}>
            <h2 style={{ color: "var(--azul-oscuro)", marginBottom: "30px", fontSize: "1.6rem" }}>
              Proceso de Homologación
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" }}>
              {[
                { step: "1", title: "Solicitud", desc: "Presenta tu solicitud de homologación" },
                { step: "2", title: "Documentación", desc: "Entrega documentos académicos" },
                { step: "3", title: "Evaluación", desc: "Revisión detallada de tus créditos" },
                { step: "4", title: "Aprobación", desc: "Validación oficial de estudios" }
              ].map((item, idx) => (
                <div key={idx} style={{
                  textAlign: "center",
                  padding: "25px",
                  background: "linear-gradient(135deg, rgba(90, 12, 40, 0.1), rgba(212, 175, 55, 0.1))",
                  borderRadius: "8px",
                  border: "2px solid rgba(212, 175, 55, 0.3)"
                }}>
                  <div style={{
                    background: "var(--naranja)",
                    color: "white",
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.5rem",
                    fontWeight: "bold",
                    margin: "0 auto 15px"
                  }}>
                    {item.step}
                  </div>
                  <h3 style={{ color: "var(--azul-oscuro)", marginBottom: "8px" }}>{item.title}</h3>
                  <p style={{ color: "#666", fontSize: "0.9rem", margin: 0 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: "linear-gradient(135deg, var(--azul-oscuro), var(--vino-medio))", color: "white", padding: "40px", borderRadius: "12px", textAlign: "center" }}>
            <h2 style={{ marginBottom: "20px" }}>¿Listo para validar tus estudios?</h2>
            <p style={{ fontSize: "1.1rem", marginBottom: "25px", opacity: 0.9 }}>
              Contáctanos para iniciar tu proceso de homologación académica
            </p>
            <Link
              to="/contacto"
              style={{
                display: "inline-block",
                background: "#D4AF37",
                color: "#5A0C28",
                padding: "12px 30px",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: "700",
                fontSize: "1rem",
                transition: "all 0.3s",
                boxShadow: "0 4px 15px rgba(212, 175, 55, 0.3)"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(212, 175, 55, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 15px rgba(212, 175, 55, 0.3)";
              }}
            >
              <i className="fas fa-envelope"></i> Contactar
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <SharedFooter />
    </div>
  );
}
