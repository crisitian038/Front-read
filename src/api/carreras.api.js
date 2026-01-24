import api from "./api";
import publicApi from "./publicApi";

// Obtener todas las carreras (público)
export const getCarreras = async () => {
  try {
    const res = await publicApi.get("/carreras");
    if (Array.isArray(res.data)) {
      return res.data;
    }
    if (res.data.content) {
      return res.data.content;
    }
    return [];
  } catch (error) {
    console.error("❌ Error en getCarreras:", error);
    throw error;
  }
};

// Obtener top 3 carreras (público)
export const getCarrerasTop = async () => {
  try {
    const res = await publicApi.get("/carreras/top");
    if (Array.isArray(res.data)) {
      return res.data;
    }
    return [];
  } catch (error) {
    console.error("❌ Error en getCarrerasTop:", error);
    throw error;
  }
};

// Obtener carrera por ID (público)
export const getCarreraById = async (id) => {
  try {
    const res = await publicApi.get(`/carreras/${id}`);
    return res.data;
  } catch (error) {
    console.error("❌ Error en getCarreraById:", error);
    throw error;
  }
};

// Crear carrera (admin)
export const crearCarrera = async (datos) => {
  try {
    console.log("📤 Enviando carrera:", datos);
    const res = await api.post("/carreras", datos);
    console.log("✅ Carrera creada:", res.data);
    return res.data;
  } catch (error) {
    console.error("❌ Error en crearCarrera:", error);
    console.error("📊 Status:", error.response?.status);
    console.error("📊 Data:", error.response?.data);
    console.error("📊 Message:", error.message);
    throw error;
  }
};

// Actualizar carrera (admin)
export const actualizarCarrera = async (id, datos) => {
  try {
    console.log("📤 Actualizando carrera:", id, datos);
    const res = await api.put(`/carreras/${id}`, datos);
    console.log("✅ Carrera actualizada:", res.data);
    return res.data;
  } catch (error) {
    console.error("❌ Error en actualizarCarrera:", error);
    console.error("📊 Status:", error.response?.status);
    console.error("📊 Data:", error.response?.data);
    throw error;
  }
};

// Eliminar carrera (admin)
export const eliminarCarrera = async (id) => {
  try {
    await api.delete(`/carreras/${id}`);
  } catch (error) {
    console.error("❌ Error en eliminarCarrera:", error);
    throw error;
  }
};
