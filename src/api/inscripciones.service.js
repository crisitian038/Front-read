import api from "./api";
import publicApi from "./publicApi";

export const getInscripciones = async (page = 0) => {
  try {
    const res = await api.get(`/inscripciones?page=${page}&size=10`);
    console.log("✅ Inscripciones cargadas:", res.data);
    
    // Normalizar respuesta
    if (Array.isArray(res.data)) {
      return res.data;
    }
    if (res.data.content) {
      return res.data.content;
    }
    return res.data || [];
  } catch (error) {
    console.error("❌ Error al cargar inscripciones:", error);
    console.error("📊 Status:", error.response?.status);
    console.error("📊 Data:", error.response?.data);
    throw error;
  }
};

export const crearInscripcion = async (datos) => {
  try {
    const res = await publicApi.post("/inscripciones", datos);
    return res.data;
  } catch (error) {
    console.error("❌ Error en crearInscripcion:", error);
    console.error("📊 Response Status:", error.response?.status);
    console.error("📊 Response Data:", error.response?.data);
    console.error("📊 Response Headers:", error.response?.headers);
    throw error;
  }
};

export const aprobarInscripcion = async (id) => {
  await api.put(`/inscripciones/${id}/estado/INSCRITO`);
};

export const rechazarInscripcion = async (id) => {
  await api.put(`/inscripciones/${id}/estado/CANCELADA`);
};
