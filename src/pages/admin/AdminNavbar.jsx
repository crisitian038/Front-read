import { useAuth } from "../../Auth/useAuth";

export default function AdminNavbar() {
  const { user, logout } = useAuth();

  return (
    <header className="admin-navbar">
      <span>
        Usuario: <strong>{user?.email}</strong> ({user?.rol})
      </span>

      <button onClick={logout}>Cerrar sesión</button>
    </header>
  );
}
