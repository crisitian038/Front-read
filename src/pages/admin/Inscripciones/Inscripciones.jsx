import { useEffect, useState } from "react";
import {
    getInscripciones,
    aprobarInscripcion,
    rechazarInscripcion
} from "../../../api/inscripciones.service";
import { exportToExcel, exportToPDF } from "../../../utils/exportUtils";

const ITEMS_PER_PAGE = 10;

export default function Inscripciones() {
    const [inscripciones, setInscripciones] = useState([]);
    const [filteredInscripciones, setFilteredInscripciones] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [statusFilter, setStatusFilter] = useState("TODOS");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedInscripcion, setSelectedInscripcion] = useState(null);

    const cargarInscripciones = async () => {
        try {
            setLoading(true);
            const data = await getInscripciones();
            setInscripciones(Array.isArray(data) ? data : []);
        } catch (e) {
            console.error("Error cargando inscripciones:", e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        cargarInscripciones();
    }, []);

    // Filtrar inscripciones
    useEffect(() => {
        let filtered = inscripciones;

        // Filtro por estado
        if (statusFilter !== "TODOS") {
            filtered = filtered.filter((i) => i.estado === statusFilter);
        }

        // Filtro por búsqueda
        if (searchTerm) {
            const searchLower = searchTerm.toLowerCase();
            filtered = filtered.filter(
                (i) =>
                    i.nombreCompleto?.toLowerCase().includes(searchLower) ||
                    i.email?.toLowerCase().includes(searchLower) ||
                    i.carrera?.toLowerCase().includes(searchLower)
            );
        }

        setFilteredInscripciones(filtered);
        setCurrentPage(1);
    }, [inscripciones, statusFilter, searchTerm]);

    // Paginación
    const totalPages = Math.ceil(filteredInscripciones.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedInscripciones = filteredInscripciones.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    const handleSelectInscripcion = (inscripcion) => {
        setSelectedInscripcion(inscripcion);
        updateSidebar(inscripcion);
    };

    const updateSidebar = (inscripcion) => {
        const sidebar = document.getElementById("sidebar-admin");
        if (!sidebar) return;

        const title = sidebar.querySelector(".sidebar-title");
        const subtitle = sidebar.querySelector(".sidebar-subtitle");
        const content = sidebar.querySelector(".glossary-content");
        const actions = document.getElementById("sidebar-actions");

        if (title) title.textContent = "Detalles de Inscripción";
        if (subtitle) subtitle.textContent = inscripcion.nombreCompleto || "Sin nombre";

        if (content) {
            content.innerHTML = `
                <div class="glossary-entry">
                    <strong>Email:</strong>
                    <div class="content">${inscripcion.email || "-"}</div>
                </div>
                <div class="glossary-entry">
                    <strong>Carrera:</strong>
                    <div class="content">${inscripcion.carrera || "-"}</div>
                </div>
                <div class="glossary-entry">
                    <strong>Estado:</strong>
                    <div class="content">
                        <span class="status-${inscripcion.estado?.toLowerCase() || "pendiente"}">
                            ${inscripcion.estado || "PENDIENTE"}
                        </span>
                    </div>
                </div>
                <div class="glossary-entry">
                    <strong>Teléfono:</strong>
                    <div class="content">${inscripcion.telefono || "-"}</div>
                </div>
            `;
        }

        if (actions) {
            actions.innerHTML = "";
            
            if (inscripcion.estado !== "INSCRITO") {
                const btnAprobar = document.createElement("button");
                btnAprobar.className = "btn btn-inscrito";
                btnAprobar.textContent = "Aprobar";
                btnAprobar.onClick = () => handleAprobar(inscripcion.id);
                actions.appendChild(btnAprobar);
            }

            if (inscripcion.estado !== "RECHAZADA") {
                const btnRechazar = document.createElement("button");
                btnRechazar.className = "btn btn-cancelado";
                btnRechazar.textContent = "Rechazar";
                btnRechazar.onClick = () => handleRechazar(inscripcion.id);
                actions.appendChild(btnRechazar);
            }
        }
    };

    const handleAprobar = async (id) => {
        if (confirm("¿Aprobar esta inscripción?")) {
            try {
                await aprobarInscripcion(id);
                cargarInscripciones();
            } catch (e) {
                console.error("Error:", e);
            }
        }
    };

    const handleRechazar = async (id) => {
        if (confirm("¿Rechazar esta inscripción?")) {
            try {
                await rechazarInscripcion(id);
                cargarInscripciones();
            } catch (e) {
                console.error("Error:", e);
            }
        }
    };

    const handleExportarExcel = () => {
        const dataToExport = filteredInscripciones.map((i) => ({
            Nombre: i.nombreCompleto,
            Email: i.email,
            Carrera: i.carrera,
            Estado: i.estado,
            Teléfono: i.telefono,
            Fecha: i.fechaCreacion,
        }));
        exportToExcel(dataToExport, `Inscripciones_${new Date().toISOString().split('T')[0]}`);
    };

    const handleExportarPDF = () => {
        const dataToExport = filteredInscripciones.map((i) => ({
            Nombre: i.nombreCompleto,
            Email: i.email,
            Carrera: i.carrera,
            Estado: i.estado,
            Teléfono: i.telefono,
            Fecha: i.fechaCreacion,
        }));
        exportToPDF(dataToExport, `Inscripciones_${new Date().toISOString().split('T')[0]}`, "Reporte de Inscripciones");
    };

    return (
        <div>
            {/* Encabezado */}
            <div className="topline">
                <div>
                    <h1>Panel de Administración — Inscripciones</h1>
                    <div className="note">
                        Gestiona el estado de todas las inscripciones recibidas.
                    </div>
                </div>
                <div style={{ display: "flex", gap: "10px" }}>
                    <button className="btn btn-revisar" onClick={cargarInscripciones}>
                        <i className="fas fa-sync-alt"></i> Actualizar
                    </button>
                    <button className="btn btn-revisar" onClick={handleExportarExcel}>
                        <i className="fas fa-file-excel"></i> Excel
                    </button>
                    <button className="btn btn-revisar" onClick={handleExportarPDF}>
                        <i className="fas fa-file-pdf"></i> PDF
                    </button>
                </div>
            </div>

            {/* Filtros de estado */}
            <div className="status-controls">
                {["TODOS", "EN_PROCESO", "INSCRITO", "CANCELADA"].map((status) => (
                    <button
                        key={status}
                        className={`status-btn ${statusFilter === status ? "active" : ""}`}
                        onClick={() => setStatusFilter(status)}
                    >
                        {status}
                    </button>
                ))}
            </div>

            {/* Búsqueda */}
            <div className="filters-section">
                <div className="search-box">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Buscar en inscripciones..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    {searchTerm && (
                        <button
                            className="btn-clear-search"
                            onClick={() => setSearchTerm("")}
                            title="Limpiar búsqueda"
                        >
                            <i className="fas fa-times"></i>
                        </button>
                    )}
                </div>
            </div>

            {/* Tabla */}
            {loading ? (
                <div style={{ textAlign: "center", padding: "40px", color: "var(--muted)" }}>
                    <i className="fas fa-spinner fa-spin"></i> Cargando inscripciones...
                </div>
            ) : paginatedInscripciones.length === 0 ? (
                <div style={{ textAlign: "center", padding: "40px", color: "var(--muted)" }}>
                    No hay inscripciones para mostrar
                </div>
            ) : (
                <>
                    <div className="table-wrap">
                        <table>
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Email</th>
                                    <th>Carrera</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedInscripciones.map((inscripcion) => (
                                    <tr
                                        key={inscripcion.id}
                                        onClick={() => handleSelectInscripcion(inscripcion)}
                                        style={{ cursor: "pointer" }}
                                    >
                                        <td>{inscripcion.nombreCompleto}</td>
                                        <td>{inscripcion.email}</td>
                                        <td>{inscripcion.carrera}</td>
                                        <td>
                                            <span className={`status-${inscripcion.estado?.toLowerCase() || "pendiente"}`}>
                                                {inscripcion.estado || "PENDIENTE"}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="actions">
                                                {inscripcion.estado !== "INSCRITO" && (
                                                    <button
                                                        className="btn btn-inscrito"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleAprobar(inscripcion.id);
                                                        }}
                                                    >
                                                        Aprobar
                                                    </button>
                                                )}
                                                {inscripcion.estado !== "RECHAZADA" && (
                                                    <button
                                                        className="btn btn-cancelado"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleRechazar(inscripcion.id);
                                                        }}
                                                    >
                                                        Rechazar
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Paginación */}
                    <div className="pagination">
                        <button
                            className="pagination-btn"
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(currentPage - 1)}
                        >
                            ‹ Anterior
                        </button>
                        <div className="pagination-numbers">
                            {Array.from({ length: totalPages }, (_, i) => i + 1)
                                .slice(
                                    Math.max(0, currentPage - 2),
                                    Math.min(totalPages, currentPage + 3)
                                )
                                .map((page) => (
                                    <button
                                        key={page}
                                        className={`page-number ${currentPage === page ? "active" : ""}`}
                                        onClick={() => setCurrentPage(page)}
                                    >
                                        {page}
                                    </button>
                                ))}
                        </div>
                        <button
                            className="pagination-btn"
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage(currentPage + 1)}
                        >
                            Siguiente ›
                        </button>
                        <span className="pagination-info">
                            Mostrando {startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, filteredInscripciones.length)} de {filteredInscripciones.length}
                        </span>
                    </div>
                </>
            )}
        </div>
    );
}

