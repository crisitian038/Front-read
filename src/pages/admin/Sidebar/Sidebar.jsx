import { NavLink } from 'react-router-dom';
import { useAuth } from '../../../Auth/useAuth';

export default function Sidebar() {

  const { user } = useAuth();

  return (
    <aside className="admin-sidebar">
      <h3>Panel</h3>

      <nav>
        <NavLink to="contactos">Contactos</NavLink>
        <NavLink to="inscripciones">Inscripciones</NavLink>

        {user?.rol === 'ADMIN' && (
          <NavLink to="usuarios">Usuarios</NavLink>
        )}
      </nav>
    </aside>
  );
}
