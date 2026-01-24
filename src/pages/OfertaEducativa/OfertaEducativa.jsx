import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SharedHeader from "../../components/SharedHeader";
import SharedFooter from "../../components/SharedFooter";
import InscripcionModal from "../../components/InscripcionModal";
import { getCarreras } from "../../api/carreras.api";
import "../../assets/styles/global.css";
import BachilleratoModal from "../../components/BachilleratoModal";


export default function OfertaEducativa() {
  const [selectedCarrera, setSelectedCarrera] = useState(null);
  const [carreras, setCarreras] = useState([]);
  const [loadingCarreras, setLoadingCarreras] = useState(true);

    const [open, setOpen] = useState(false);


  // Cargar carreras del backend
  useEffect(() => {
    const loadCarreras = async () => {
      try {
        const data = await getCarreras();
        if (data && data.length > 0) {
          setCarreras(data);
        } else {
          setCarreras([]);
        }
      } catch (error) {
        console.error("Error cargando carreras:", error);
        setCarreras([]);
      } finally {
        setLoadingCarreras(false);
      }
    };

    loadCarreras();
  }, []);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SharedHeader />

      {/* CONTENIDO */}
      <section style={{ padding: "60px 20px", background: "#f6f8fb", flex: 1 }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h1 style={{ fontSize: "2.5rem", color: "var(--azul-oscuro)", marginBottom: "50px", textAlign: "center" }}>
            Oferta Educativa
          </h1>
          {/* ===== BACHILLERATO ===== */}
<section style={{ marginBottom: "80px" }}>
  <h2
    style={{
      fontSize: "2rem",
      color: "var(--azul-oscuro)",
      marginBottom: "30px",
      textAlign: "center"
    }}
  >
    Bachillerato
  </h2>

<div
  style={{
    width: "100%",
    background: "white",
    padding: "45px 60px",
    borderRadius: "16px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
    textAlign: "center"
  }}
>

    <h3 style={{ color: "var(--azul-oscuro)", marginBottom: "15px" }}>
      Bachillerato General
    </h3>

    <p style={{ color: "#555", lineHeight: 1.6, marginBottom: "25px" }}>
      Forma tu futuro académico con nuestro bachillerato.
      Inscripciones abiertas.
    </p>

    <button
      onClick={() => setOpen(true)}
      style={{
        background: "var(--azul-oscuro)",
        color: "white",
        padding: "12px 25px",
        borderRadius: "8px",
        border: "none",
        fontWeight: "600",
        cursor: "pointer"
      }}
    >
      Inscribirme
    </button>
  </div>

  {open && <BachilleratoModal onClose={() => setOpen(false)} />}
</section>



{/* ===== LICENCIATURAS E INGENIERÍAS ===== */}
<h2
  style={{
    fontSize: "2rem",
    color: "var(--azul-oscuro)",
    marginBottom: "40px",
    textAlign: "center"
  }}
>
  Licenciaturas e Ingenierías
</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "30px" }}>
            {loadingCarreras ? (
              <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "40px", color: "#666" }}>
                <i className="fas fa-spinner fa-spin"></i> Cargando carreras...
              </div>
            ) : carreras.length === 0 ? (
              <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "40px", color: "#666" }}>
                No hay carreras disponibles
              </div>
            ) : (
              carreras.map((carrera) => (
              <div key={carrera.id} style={{
                background: "white",
                padding: "30px",
                borderRadius: "12px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                transition: "transform 0.3s, box-shadow 0.3s",
                border: "2px solid transparent",
                cursor: "pointer"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 8px 25px rgba(90, 12, 40, 0.15)";
                e.currentTarget.style.borderColor = "var(--naranja)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
                e.currentTarget.style.borderColor = "transparent";
              }}
              >
                <h3 style={{ color: "var(--azul-oscuro)", marginBottom: "10px", fontSize: "1.4rem" }}>
                  {carrera.nombre}
                </h3>
                <p style={{ color: "var(--naranja)", fontWeight: "600", marginBottom: "15px" }}>
                  <i className="fas fa-graduation-cap"></i> {carrera.modalidad}
                </p>
                <p style={{ color: "#555", lineHeight: 1.6, marginBottom: "20px" }}>
                  {carrera.descripcion}
                </p>
                
                <button
                  onClick={() => setSelectedCarrera(carrera)}
                  style={{
                    display: "inline-block",
                    marginTop: "25px",
                    background: "var(--azul-oscuro)",
                    color: "white",
                    padding: "10px 20px",
                    borderRadius: "6px",
                    border: "none",
                    fontWeight: "600",
                    transition: "all 0.3s",
                    cursor: "pointer"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--naranja)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "var(--azul-oscuro)";
                  }}
                >
                  Inscribirse
                </button>
              </div>
              ))
            )}
          </div>
        </div>
      </section>

      {selectedCarrera && (
        <InscripcionModal 
          carrera={selectedCarrera} 
          onClose={() => setSelectedCarrera(null)} 
        />
      )}

      {/* FOOTER */}
      <SharedFooter />
    </div>
  );
}
