import { useState } from "react";
import { crearBachillerato } from "../api/bachillerato.api";

export default function BachilleratoModal({ onClose }) {
  const [form, setForm] = useState({
    nombreCompleto: "",
    email: "",
    telefono: "",
    curp: "",
    fechaNacimiento: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await crearBachillerato({
        ...form,
        usuario: { id: 1 } // 🔴 luego lo conectamos al usuario logueado
      });

      alert("Solicitud enviada correctamente");
      onClose();
    } catch (error) {
      alert("Error al enviar la solicitud");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">

        <h2>Inscripción Bachillerato</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="nombreCompleto"
            placeholder="Nombre completo"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Correo electrónico"
            onChange={handleChange}
            required
          />

          <input
            name="telefono"
            placeholder="Teléfono"
            onChange={handleChange}
            required
          />

          <input
            name="curp"
            placeholder="CURP"
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="fechaNacimiento"
            onChange={handleChange}
            required
          />

          <div className="modal-actions">
            <button type="submit">Enviar</button>
            <button type="button" onClick={onClose}>
              Cancelar
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
