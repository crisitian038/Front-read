import { NavLink } from "react-router-dom";
import { useAuth } from "../../Auth/useAuth";

export default function AdminSidebar() {
  const { user } = useAuth();

  return (
    <aside className="admin-sidebar">
      <h2 className="logo">Red Educativa</h2>

      <nav>
        <NavLink to="/admin">Inicio</NavLink>
        <NavLink to="/admin/contactos">Contactos</NavLink>
        <NavLink to="/admin/inscripciones">Inscripciones</NavLink>

        {user?.rol === "ADMIN" && (
          <NavLink to="/admin/usuarios">Usuarios</NavLink>
        )}
      </nav>
    </aside>
  );
}
