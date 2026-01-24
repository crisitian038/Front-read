import { useState, useEffect } from "react";
import { getCarreras, crearCarrera, actualizarCarrera, eliminarCarrera } from "../../../api/carreras.api";
import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";

export default function Carreras() {
  const [carreras, setCarreras] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    modalidad: "Presencial",
    activa: true
  });

  useEffect(() => {
    cargarCarreras();
  }, []);

  const cargarCarreras = async () => {
    try {
      setLoading(true);
      const data = await getCarreras();
      setCarreras(data);
    } catch (err) {
      setError("Error al cargar carreras");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.nombre.trim()) {
      setError("El nombre es requerido");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      if (editingId) {
        await actualizarCarrera(editingId, formData);
        setSuccess("Carrera actualizada correctamente");
      } else {
        await crearCarrera(formData);
        setSuccess("Carrera creada correctamente");
      }

      setFormData({ nombre: "", descripcion: "", modalidad: "Presencial", activa: true });
      setEditingId(null);
      setShowForm(false);
      await cargarCarreras();
    } catch (err) {
      console.error("❌ Error completo:", err);
      const errorMsg = err.response?.data?.message || err.message || "Error al guardar carrera";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (carrera) => {
    setFormData({
      nombre: carrera.nombre,
      descripcion: carrera.descripcion,
      modalidad: carrera.modalidad,
      activa: carrera.activa
    });
    setEditingId(carrera.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar esta carrera?")) {
      try {
        setLoading(true);
        await eliminarCarrera(id);
        setSuccess("Carrera eliminada correctamente");
        await cargarCarreras();
      } catch (err) {
        setError("Error al eliminar carrera");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCancel = () => {
    setFormData({ nombre: "", descripcion: "", modalidad: "Presencial", activa: true });
    setEditingId(null);
    setShowForm(false);
    setError("");
  };

  const handleExportarExcel = () => {
    try {
      const dataExport = carreras.map(c => ({
        Nombre: c.nombre,
        Descripción: c.descripcion,
        Modalidad: c.modalidad,
        "Activa": c.activa ? "Sí" : "No",
        "Solicitudes": c.solicitudes || 0
      }));
      exportToExcel(dataExport, "carreras", "Carreras");
    } catch (err) {
      alert("Error al exportar a Excel");
    }
  };

  const handleExportarPDF = () => {
    try {
      const dataExport = carreras.map(c => ({
        Nombre: c.nombre,
        Descripción: c.descripcion,
        Modalidad: c.modalidad,
        "Activa": c.activa ? "Sí" : "No",
        "Solicitudes": c.solicitudes || 0
      }));
      exportToPDF(dataExport, "carreras", "Reporte de Carreras");
    } catch (err) {
      alert("Error al exportar a PDF");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <div style={{ marginBottom: "20px" }}>
        <h2 style={{ color: "var(--azul-oscuro)", marginBottom: "20px" }}>
          <i className="fas fa-graduation-cap"></i> Gestión de Carreras
        </h2>

        {error && (
          <div style={{
            background: "rgba(244, 67, 54, 0.1)",
            border: "2px solid #f44336",
            color: "#c62828",
            padding: "15px",
            borderRadius: "8px",
            marginBottom: "15px"
          }}>
            <i className="fas fa-exclamation-circle"></i> {error}
          </div>
        )}

        {success && (
          <div style={{
            background: "rgba(76, 175, 80, 0.1)",
            border: "2px solid #4CAF50",
            color: "#2e7d32",
            padding: "15px",
            borderRadius: "8px",
            marginBottom: "15px"
          }}>
            <i className="fas fa-check-circle"></i> {success}
          </div>
        )}

        <div style={{ display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap" }}>
          <button
            onClick={() => setShowForm(!showForm)}
            style={{
              background: "var(--azul-oscuro)",
              color: "white",
              padding: "10px 20px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "600"
            }}
          >
            <i className="fas fa-plus"></i> {editingId ? "Editando..." : "Nueva Carrera"}
          </button>
          <button
            onClick={handleExportarExcel}
            style={{
              background: "#4CAF50",
              color: "white",
              padding: "10px 20px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            <i className="fas fa-file-excel"></i> Excel
          </button>
          <button
            onClick={handleExportarPDF}
            style={{
              background: "#f44336",
              color: "white",
              padding: "10px 20px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            <i className="fas fa-file-pdf"></i> PDF
          </button>
        </div>

        {showForm && (
          <div style={{
            background: "white",
            padding: "20px",
            borderRadius: "8px",
            marginBottom: "20px",
            border: "2px solid var(--azul-oscuro)"
          }}>
            <h3 style={{ marginTop: 0 }}>
              {editingId ? "Editar Carrera" : "Nueva Carrera"}
            </h3>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", fontWeight: "600", marginBottom: "5px" }}>
                  Nombre *
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "2px solid #ddd",
                    borderRadius: "6px",
                    boxSizing: "border-box"
                  }}
                />
              </div>

              <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", fontWeight: "600", marginBottom: "5px" }}>
                  Descripción
                </label>
                <textarea
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleChange}
                  rows="4"
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "2px solid #ddd",
                    borderRadius: "6px",
                    boxSizing: "border-box"
                  }}
                />
              </div>

              <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", fontWeight: "600", marginBottom: "5px" }}>
                  Modalidad
                </label>
                <select
                  name="modalidad"
                  value={formData.modalidad}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "2px solid #ddd",
                    borderRadius: "6px"
                  }}
                >
                  <option value="Presencial">Presencial</option>
                  <option value="En Línea">En Línea</option>
                  <option value="Híbrida">Híbrida</option>
                </select>
              </div>

              <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <input
                    type="checkbox"
                    name="activa"
                    checked={formData.activa}
                    onChange={handleChange}
                  />
                  Activa
                </label>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    background: "var(--azul-oscuro)",
                    color: "white",
                    padding: "10px 20px",
                    border: "none",
                    borderRadius: "6px",
                    cursor: loading ? "not-allowed" : "pointer",
                    opacity: loading ? 0.6 : 1
                  }}
                >
                  {loading ? "Guardando..." : "Guardar"}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  style={{
                    background: "#999",
                    color: "white",
                    padding: "10px 20px",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer"
                  }}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Tabla de Carreras */}
      <div style={{
        background: "white",
        borderRadius: "8px",
        overflow: "hidden",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}>
        <table style={{
          width: "100%",
          borderCollapse: "collapse"
        }}>
          <thead>
            <tr style={{ background: "var(--azul-oscuro)", color: "white" }}>
              <th style={{ padding: "15px", textAlign: "left" }}>Nombre</th>
              <th style={{ padding: "15px", textAlign: "left" }}>Descripción</th>
              <th style={{ padding: "15px", textAlign: "center" }}>Modalidad</th>
              <th style={{ padding: "15px", textAlign: "center" }}>Estado</th>
              <th style={{ padding: "15px", textAlign: "center" }}>Solicitudes</th>
              <th style={{ padding: "15px", textAlign: "center" }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan="6" style={{ padding: "20px", textAlign: "center" }}>
                  Cargando...
                </td>
              </tr>
            )}
            {!loading && carreras.length === 0 && (
              <tr>
                <td colSpan="6" style={{ padding: "20px", textAlign: "center", color: "#999" }}>
                  No hay carreras registradas
                </td>
              </tr>
            )}
            {carreras.map((carrera, idx) => (
              <tr key={carrera.id} style={{
                background: idx % 2 === 0 ? "#f9f9f9" : "white",
                borderBottom: "1px solid #eee"
              }}>
                <td style={{ padding: "15px" }}>
                  <strong>{carrera.nombre}</strong>
                </td>
                <td style={{ padding: "15px" }}>
                  {carrera.descripcion ? carrera.descripcion.substring(0, 50) + "..." : "-"}
                </td>
                <td style={{ padding: "15px", textAlign: "center" }}>
                  <span style={{
                    background: carrera.modalidad === "Presencial" ? "#e3f2fd" : "#f3e5f5",
                    padding: "5px 10px",
                    borderRadius: "4px",
                    fontSize: "0.9rem"
                  }}>
                    {carrera.modalidad}
                  </span>
                </td>
                <td style={{ padding: "15px", textAlign: "center" }}>
                  <span style={{
                    background: carrera.activa ? "#c8e6c9" : "#ffcccc",
                    color: carrera.activa ? "#2e7d32" : "#c62828",
                    padding: "5px 10px",
                    borderRadius: "4px",
                    fontSize: "0.9rem"
                  }}>
                    {carrera.activa ? "Activa" : "Inactiva"}
                  </span>
                </td>
                <td style={{ padding: "15px", textAlign: "center" }}>
                  {carrera.solicitudes || 0}
                </td>
                <td style={{ padding: "15px", textAlign: "center" }}>
                  <button
                    onClick={() => handleEdit(carrera)}
                    style={{
                      background: "var(--naranja)",
                      color: "white",
                      padding: "6px 12px",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      marginRight: "5px"
                    }}
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(carrera.id)}
                    style={{
                      background: "#f44336",
                      color: "white",
                      padding: "6px 12px",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer"
                    }}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
