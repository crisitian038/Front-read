import SharedHeader from "../../components/SharedHeader";
import SharedFooter from "../../components/SharedFooter";

export default function Sucursales() {
  const sucursales = [
    {
      id: 1,
      nombre: "Sucursal Centro",
      direccion: "Av. Principal #123, Centro",
      mapa: "https://maps.google.com/maps?q=19.432608,-99.133209&z=15&output=embed",
    },
    {
      id: 2,
      nombre: "Sucursal Norte",
      direccion: "Zona Norte, Ciudad",
      mapa: "https://maps.google.com/maps?q=19.432608,-99.133209&z=15&output=embed",
    },
    {
      id: 3,
      nombre: "Sucursal Sur",
      direccion: "Zona Sur, Ciudad",
      mapa: "https://maps.google.com/maps?q=19.432608,-99.133209&z=15&output=embed",
    },
    {
      id: 4,
      nombre: "Sucursal Oriente",
      direccion: "Zona Oriente, Ciudad",
      mapa: "https://maps.google.com/maps?q=19.432608,-99.133209&z=15&output=embed",
    },
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SharedHeader />

      {/* HERO */}
      <section
        style={{
          background:
            "linear-gradient(135deg, rgba(90,12,40,.95), rgba(157,36,73,.9))",
          color: "white",
          padding: "90px 20px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "2.6rem", fontWeight: 800 }}>
          Visítanos
        </h1>
        <p style={{ opacity: 0.9, marginTop: "10px", maxWidth: "600px", marginInline: "auto" }}>
          Contamos con diferentes sucursales para estar siempre cerca de ti
        </p>
      </section>

      {/* SUCURSALES */}
      <section style={{ background: "#f6f8fb", padding: "70px 20px", flex: 1 }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          {sucursales.map((s, index) => (
            <div
              key={s.id}
              style={{
                display: "grid",
                gridTemplateColumns:
                  index % 2 === 0 ? "1.2fr 1fr" : "1fr 1.2fr",
                gap: "30px",
                marginBottom: "60px",
                alignItems: "center",
              }}
            >
              {/* MAPA */}
              <div
                style={{
                  height: "340px",
                  borderRadius: "18px",
                  overflow: "hidden",
                  boxShadow: "0 15px 40px rgba(0,0,0,.15)",
                  order: index % 2 === 0 ? 1 : 2,
                }}
              >
                <iframe
                  src={s.mapa}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  title={s.nombre}
                />
              </div>

              {/* INFO */}
              <div
                style={{
                  background: "white",
                  padding: "40px",
                  borderRadius: "18px",
                  boxShadow: "0 10px 30px rgba(0,0,0,.1)",
                  order: index % 2 === 0 ? 2 : 1,
                }}
              >
                <span
                  style={{
                    color: "#D4AF37",
                    fontWeight: 700,
                    letterSpacing: "1px",
                    fontSize: "0.85rem",
                  }}
                >
                  SUCURSAL
                </span>

                <h2
                  style={{
                    color: "#5A0C28",
                    marginTop: "10px",
                    fontSize: "1.9rem",
                  }}
                >
                  {s.nombre}
                </h2>

                <p
                  style={{
                    color: "#6b7280",
                    marginTop: "12px",
                    lineHeight: 1.6,
                  }}
                >
                  {s.direccion}
                </p>

                <a
                  href="https://maps.app.goo.gl/x4Nq1Ugyu58MpEqh7"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-block",
                    marginTop: "25px",
                    background: "#5A0C28",
                    color: "white",
                    padding: "12px 22px",
                    borderRadius: "10px",
                    fontWeight: 600,
                    textDecoration: "none",
                    transition: "background .3s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#7a1438")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "#5A0C28")
                  }
                >
                  Cómo llegar →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <SharedFooter />
    </div>
  );
}
