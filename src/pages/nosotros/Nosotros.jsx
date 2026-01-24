import { Link } from "react-router-dom";
import SharedHeader from "../../components/SharedHeader";
import SharedFooter from "../../components/SharedFooter";
import "../../assets/styles/global.css";

export default function Nosotros() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SharedHeader />

      {/* CONTENIDO */}
      <section style={{ padding: "60px 20px", background: "#f6f8fb", flex: 1 }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h1 style={{ fontSize: "2.5rem", color: "var(--azul-oscuro)", marginBottom: "30px", textAlign: "center" }}>
            Acerca de Red Educativa México
          </h1>

          <div style={{ background: "white", padding: "40px", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", marginBottom: "40px" }}>
            <h2 style={{ color: "var(--azul-oscuro)", marginBottom: "20px" }}>Nuestra Misión</h2>
            <p style={{ fontSize: "1.1rem", lineHeight: 1.6, color: "#555" }}>
              Red Educativa México es una plataforma integral dedicada a la gestión, evaluación y homologación de programas educativos a nivel superior. 
              Trabajamos en conjunto con instituciones educativas para garantizar la calidad y acreditación de programas académicos bajo estándares internacionales.
            </p>
          </div>

          <div style={{ background: "white", padding: "40px", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", marginBottom: "40px" }}>
            <h2 style={{ color: "var(--azul-oscuro)", marginBottom: "20px" }}>Nuestros Valores</h2>
            <ul style={{ fontSize: "1.1rem", lineHeight: 1.8, color: "#555", paddingLeft: "20px" }}>
              <li><strong>Excelencia:</strong> Buscamos la mejora continua en la calidad educativa</li>
              <li><strong>Integridad:</strong> Actuamos con transparencia y responsabilidad</li>
              <li><strong>Innovación:</strong> Adoptamos tecnologías y metodologías modernas</li>
              <li><strong>Inclusión:</strong> Promovemos acceso equitativo a la educación de calidad</li>
              <li><strong>Colaboración:</strong> Trabajamos en conjunto con instituciones y stakeholders</li>
            </ul>
          </div>

          <div style={{ background: "white", padding: "40px", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
            <h2 style={{ color: "var(--azul-oscuro)", marginBottom: "20px" }}>¿Por qué Elegirnos?</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "25px" }}>
              {[
                { title: "Experiencia", desc: "Años de trayectoria en evaluación educativa" },
                { title: "Acreditación", desc: "Cumplimos con estándares internacionales" },
                { title: "Plataforma Moderna", desc: "Tecnología avanzada para gestión eficiente" },
                { title: "Apoyo Continuo", desc: "Equipo dedicado a tu éxito educativo" }
              ].map((item, idx) => (
                <div key={idx} style={{ padding: "20px", background: "#f9f9f9", borderRadius: "8px", borderLeft: "4px solid var(--naranja)" }}>
                  <h3 style={{ color: "var(--naranja)", marginBottom: "10px" }}>{item.title}</h3>
                  <p style={{ color: "#666", fontSize: "0.95rem" }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <SharedFooter />
    </div>
  );
}
