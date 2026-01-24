import { useEffect, useState } from "react";
import {
  getNoticias,
  crearNoticia,
  actualizarNoticia,
  eliminarNoticia
} from "../../../api/noticias.api";

import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";

export default function Noticias() {
  const [noticias, setNoticias] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    titulo: "",
    descripcionCorta: "",
    introduccion: "",
    contenido: "",
    imagen: "",
    publicada: true
  });
  const [search, setSearch] = useState("");
const [estadoFiltro, setEstadoFiltro] = useState("todas"); // todas | publicadas | borrador
const [ordenFecha, setOrdenFecha] = useState("desc"); // desc | asc


const noticiasFiltradas = noticias
  .filter((n) => {
    const texto = search.toLowerCase();
    const coincideTexto =
      n.titulo?.toLowerCase().includes(texto) ||
      n.descripcionCorta?.toLowerCase().includes(texto) ||
      n.introduccion?.toLowerCase().includes(texto) ||
      n.contenido?.toLowerCase().includes(texto);

    const coincideEstado =
      estadoFiltro === "todas" ||
      (estadoFiltro === "publicadas" && n.publicada) ||
      (estadoFiltro === "borrador" && !n.publicada);

    return coincideTexto && coincideEstado;
  })
  .sort((a, b) => {
    if (!a.fecha || !b.fecha) return 0;
    return ordenFecha === "desc"
      ? new Date(b.fecha) - new Date(a.fecha)
      : new Date(a.fecha) - new Date(b.fecha);
  });


  useEffect(() => {
    cargarNoticias();
  }, []);

  const cargarNoticias = async () => {
    try {
      setLoading(true);
      const data = await getNoticias();
      setNoticias(data);
    } catch {
      setError("Error al cargar noticias");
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

    if (!formData.titulo.trim()) {
      setError("El título es obligatorio");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      if (editingId) {
        await actualizarNoticia(editingId, formData);
        setSuccess("Noticia actualizada correctamente");
      } else {
        await crearNoticia(formData);
        setSuccess("Noticia creada correctamente");
      }

      resetForm();
      await cargarNoticias();
    } catch {
      setError("Error al guardar noticia");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      titulo: "",
      descripcionCorta: "",
      introduccion: "",
      contenido: "",
      imagen: "",
      publicada: true
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (noticia) => {
    setFormData({
      titulo: noticia.titulo,
      descripcionCorta: noticia.descripcionCorta || "",
      introduccion: noticia.introduccion || "",
      contenido: noticia.contenido || "",
      imagen: noticia.imagen || "",
      publicada: noticia.publicada
    });
    setEditingId(noticia.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar esta noticia?")) return;

    try {
      setLoading(true);
      await eliminarNoticia(id);
      setSuccess("Noticia eliminada correctamente");
      await cargarNoticias();
    } catch {
      setError("Error al eliminar noticia");
    } finally {
      setLoading(false);
    }
  };

  const exportarExcel = () => {
    const data = noticias.map(n => ({
      Título: n.titulo,
      Descripción: n.descripcionCorta,
      Fecha: n.fecha,
      Publicada: n.publicada ? "Sí" : "No"
    }));
    exportToExcel(data, "noticias", "Noticias");
  };

  const exportarPDF = () => {
    const data = noticias.map(n => ({
      Título: n.titulo,
      Descripción: n.descripcionCorta,
      Fecha: n.fecha,
      Publicada: n.publicada ? "Sí" : "No"
    }));
    exportToPDF(data, "noticias", "Reporte de Noticias");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2 style={{ color: "var(--azul-oscuro)", marginBottom: "20px" }}>
        <i className="fas fa-newspaper"></i> Gestión de Noticias
      </h2>

      {error && (
        <div style={{
          background: "rgba(244,67,54,0.1)",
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
          background: "rgba(76,175,80,0.1)",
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
          <i className="fas fa-plus"></i> {editingId ? "Editando..." : "Nueva Noticia"}
        </button>

        <button
          onClick={exportarExcel}
          style={{
            background: "#4CAF50",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "6px"
          }}
        >
          <i className="fas fa-file-excel"></i> Excel
        </button>

        <button
          onClick={exportarPDF}
          style={{
            background: "#f44336",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "6px"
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
          <h3>{editingId ? "Editar Noticia" : "Nueva Noticia"}</h3>

          <form onSubmit={handleSubmit}>
            {[
              { label: "Título *", name: "titulo", type: "input" },
              { label: "Descripción corta", name: "descripcionCorta", type: "textarea" },
              { label: "Introducción", name: "introduccion", type: "textarea" },
              { label: "Contenido", name: "contenido", type: "textarea" },
              { label: "Imagen (URL)", name: "imagen", type: "input" }
            ].map(f => (
              <div key={f.name} style={{ marginBottom: "15px" }}>
                <label style={{ fontWeight: "600" }}>{f.label}</label>
                {f.type === "textarea" ? (
                  <textarea
                    name={f.name}
                    value={formData[f.name]}
                    onChange={handleChange}
                    rows="4"
                    style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "2px solid #ddd" }}
                  />
                ) : (
                  <input
                    name={f.name}
                    value={formData[f.name]}
                    onChange={handleChange}
                    style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "2px solid #ddd" }}
                  />
                )}
              </div>
            ))}

            <label style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
              <input type="checkbox" name="publicada" checked={formData.publicada} onChange={handleChange} />
              Publicada
            </label>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                type="submit"
                disabled={loading}
                style={{
                  background: "var(--azul-oscuro)",
                  color: "white",
                  padding: "10px 20px",
                  borderRadius: "6px",
                  border: "none"
                }}
              >
                {loading ? "Guardando..." : "Guardar"}
              </button>
              <button
                type="button"
                onClick={resetForm}
                style={{
                  background: "#999",
                  color: "white",
                  padding: "10px 20px",
                  borderRadius: "6px",
                  border: "none"
                }}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={{
        background: "white",
        borderRadius: "8px",
        overflow: "hidden",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}>
        {/* FILTROS */}
<div
  style={{
    background: "white",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "20px",
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
    alignItems: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  }}
>
  {/* BUSCADOR */}
  <input
    type="text"
    placeholder="Buscar noticia..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{
      flex: "1",
      minWidth: "220px",
      padding: "10px",
      borderRadius: "6px",
      border: "2px solid #ddd",
    }}
  />

  {/* ESTADO */}
  <select
    value={estadoFiltro}
    onChange={(e) => setEstadoFiltro(e.target.value)}
    style={{
      padding: "10px",
      borderRadius: "6px",
      border: "2px solid #ddd",
    }}
  >
    <option value="todas">Todas</option>
    <option value="publicadas">Publicadas</option>
    <option value="borrador">Borradores</option>
  </select>

  {/* ORDEN */}
  <select
    value={ordenFecha}
    onChange={(e) => setOrdenFecha(e.target.value)}
    style={{
      padding: "10px",
      borderRadius: "6px",
      border: "2px solid #ddd",
    }}
  >
    <option value="desc">Más recientes</option>
    <option value="asc">Más antiguas</option>
  </select>

  <span style={{ color: "#6b7280", fontSize: "0.9rem" }}>
    {noticiasFiltradas.length} resultados
  </span>
</div>

        <table width="100%">
          <thead style={{ background: "var(--azul-oscuro)", color: "white" }}>
            <tr>
              <th style={{ padding: "15px" }}>Título</th>
              <th style={{ padding: "15px" }}>Fecha</th>
              <th style={{ padding: "15px" }}>Estado</th>
              <th style={{ padding: "15px" }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
{noticiasFiltradas.map((n, i) => (
              <tr key={n.id} style={{ background: i % 2 === 0 ? "#f9f9f9" : "white" }}>
                <td style={{ padding: "15px" }}><strong>{n.titulo}</strong></td>
                <td style={{ padding: "15px", textAlign: "center" }}>{n.fecha || "-"}</td>
                <td style={{ padding: "15px", textAlign: "center" }}>
                  <span style={{
                    background: n.publicada ? "#c8e6c9" : "#ffcccc",
                    padding: "5px 10px",
                    borderRadius: "4px"
                  }}>
                    {n.publicada ? "Publicada" : "Borrador"}
                  </span>
                </td>
                <td style={{ padding: "15px", textAlign: "center" }}>
                  <button
                    onClick={() => handleEdit(n)}
                    style={{ background: "var(--naranja)", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", marginRight: "5px" }}
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(n.id)}
                    style={{ background: "#f44336", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px" }}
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
