export default function SharedFooter() {
  const linkStyle = {
    color: "inherit",
    textDecoration: "none",
    opacity: 0.8,
    transition: "opacity 0.2s ease",
  };

  return (
    <footer
      style={{
        background: "var(--azul-oscuro)",
        color: "white",
        padding: "40px 20px",
        marginTop: "40px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "30px",
            marginBottom: "30px",
          }}
        >
          {/* INFO */}
          <div>
            <h3 style={{ marginBottom: "15px" }}>Red Educativa México</h3>
            <p style={{ opacity: 0.8, fontSize: "0.9rem", lineHeight: 1.6 }}>
              Plataforma integral de evaluación, acreditación y homologación de
              programas educativos a nivel superior.
            </p>
          </div>

          {/* ENLACES */}
          <div>
            <h3 style={{ marginBottom: "15px" }}>Enlaces Rápidos</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {[
                { label: "Inicio", href: "/" },
                { label: "Nosotros", href: "/nosotros" },
                { label: "Oferta Educativa", href: "/oferta-educativa" },
                { label: "Sucursales", href: "/sucursales" },
                { label: "Noticias", href: "/noticias" },
                { label: "Ruta 286", href: "/ruta286" },
                { label: "Contacto", href: "/contacto" },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    style={linkStyle}
                    onMouseOver={(e) => (e.target.style.opacity = 1)}
                    onMouseOut={(e) => (e.target.style.opacity = 0.8)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACTO */}
          <div>
            <h3 style={{ marginBottom: "15px" }}>Contacto</h3>
            <p style={{ fontSize: "0.9rem", lineHeight: 1.8 }}>
              <a href="tel:8000440189" style={linkStyle}>
                <i className="fas fa-phone"></i> 800 0440 189
              </a>
              <br />

              <a
                href="mailto:admin@rededucativamexico.org"
                style={linkStyle}
              >
                <i className="fas fa-envelope"></i>{" "}
                admin@rededucativamexico.org
              </a>
              <br />

              <a
                href="https://maps.google.com/?q=Ciudad+de+México"
                target="_blank"
                rel="noopener noreferrer"
                style={linkStyle}
              >
                <i className="fas fa-map-marker"></i> Ciudad de México
              </a>
            </p>

            {/* REDES SOCIALES */}
            <div
  style={{
    marginTop: "14px",
    display: "flex",
    gap: "18px",
    alignItems: "center",
  }}
>
  <a
    href="https://www.facebook.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Facebook"
    style={{ color: "inherit", opacity: 0.8, fontSize: "1.1rem" }}
  >
    <i className="fab fa-facebook-f"></i>
  </a>

  <a
    href="https://www.instagram.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
    style={{ color: "inherit", opacity: 0.8, fontSize: "1.1rem" }}
  >
    <i className="fab fa-instagram"></i>
  </a>

  <a
    href="https://www.tiktok.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="TikTok"
    style={{ color: "inherit", opacity: 0.8, fontSize: "1.1rem" }}
  >
    <i className="fab fa-tiktok"></i>
  </a>

  <a
    href="https://twitter.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Twitter"
    style={{ color: "inherit", opacity: 0.8, fontSize: "1.1rem" }}
  >
    <i className="fab fa-x-twitter"></i>
    {/* Si no se ve, usa: fab fa-twitter */}
  </a>
</div>

          </div>
        </div>

        {/* FOOTER BOTTOM */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.2)",
            paddingTop: "20px",
            textAlign: "center",
            opacity: 0.8,
          }}
        >
          <p style={{ margin: 0, fontSize: "0.9rem" }}>
            © 2026 Red Educativa México. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
