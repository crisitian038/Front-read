import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import SharedHeader from "../../components/SharedHeader";
import SharedFooter from "../../components/SharedFooter";
import { getNoticiaById } from "../../api/noticias.api";

export default function NoticiaDetalle() {
  const { id } = useParams();
  const [noticia, setNoticia] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNoticia = async () => {
      try {
        const data = await getNoticiaById(id);
        setNoticia(data);
      } catch (error) {
        console.error("Error cargando noticia", error);
      } finally {
        setLoading(false);
      }
    };

    loadNoticia();
  }, [id]);

  if (loading) {
    return (
      <div style={{ padding: "80px", textAlign: "center" }}>
        Cargando noticia...
      </div>
    );
  }

  if (!noticia) {
    return (
      <div style={{ padding: "80px", textAlign: "center" }}>
        No se encontró la noticia
      </div>
    );
  }
const formatFecha = (fecha) => {
  if (!fecha) return "";
  return new Date(fecha).toLocaleDateString("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SharedHeader />

      <section style={{ padding: "60px 20px", background: "#f6f8fb", flex: 1 }}>
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            background: "white",
            borderRadius: "16px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
            overflow: "hidden",
          }}
        >
          {/* IMAGEN */}
          {noticia.imagen && (
            <div
              style={{
                height: "350px",
                backgroundImage: `url(${noticia.imagen})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          )}

          {/* CONTENIDO */}
          <div style={{ padding: "40px" }}>
            <h1
              style={{
                color: "#5A0C28",
                fontSize: "2.2rem",
                marginBottom: "15px",
              }}
            >
              {noticia.titulo}
            </h1>

            {/* RESUMEN */}
            {noticia.descripcionCorta && (
              <p
                style={{
                  color: "#9D2449",
                  fontWeight: "600",
                  marginBottom: "25px",
                  fontSize: "1.05rem",
                }}
              >
                {noticia.descripcionCorta}
              </p>
            )}

            {/* CONTENIDO COMPLETO */}
            <div
              style={{
                color: "#374151",
                lineHeight: "1.8",
                fontSize: "1rem",
                whiteSpace: "pre-line",
              }}
            >
              {noticia.contenido}
            </div>

            {/* VOLVER */}
            <div style={{ marginTop: "40px" }}>
              <Link
                to="/"
                style={{
                  color: "#9D2449",
                  fontWeight: "600",
                  textDecoration: "none",
                }}
              >
                ← Volver al inicio
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SharedFooter />
    </div>
  );
}
