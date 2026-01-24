import api from "./api";
import publicApi from "./publicApi";

// ================= ADMIN =================

// ⚠️ ESTE USA JWT
export const getNoticias = async () => {
  const res = await api.get("/api/noticias");
  return res.data;
};

export const crearNoticia = async (datos) => {
  const res = await api.post("/api/noticias", datos);
  return res.data;
};

export const actualizarNoticia = async (id, datos) => {
  const res = await api.put(`/api/noticias/${id}`, datos);
  return res.data;
};

export const eliminarNoticia = async (id) => {
  await api.delete(`/api/noticias/${id}`);
};

// ================= PUBLICO =================

export const getNoticiasPublicadas = async () => {
  const res = await publicApi.get("/api/noticias/publicadas");
  return res.data;
};

export const getNoticiaById = async (id) => {
  const res = await publicApi.get(`/api/noticias/${id}`);
  return res.data;
};
    