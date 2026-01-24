import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px 30px",
      background: "#0f172a",
      color: "#fff"
    }}>
      <h3>Mi Web</h3>

      <Link
        to="/login"
        style={{
          color: "#fff",
          textDecoration: "none",
          background: "#2563eb",
          padding: "8px 14px",
          borderRadius: "6px"
        }}
      >
        Acceder
      </Link>
    </nav>
  );
}
