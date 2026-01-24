import api from "./api";
import publicApi from "./publicApi";

export const getContactos = async () => {
  const token = localStorage.getItem("token");
  console.log("🔑 Token en localStorage:", token ? "✅ Presente" : "❌ NO PRESENTE");
  if (token) {
    console.log("📝 Token (primeros 50 caracteres):", token.substring(0, 50) + "...");
  }
  
  try {
    const res = await api.get("/contactos");

    if (Array.isArray(res.data)) {
      return res.data;
    }

    if (res.data.content) {
      return res.data.content;
    }

    return [];
  } catch (error) {
    console.error("❌ Error en getContactos:", {
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
    });
    throw error;
  }
};

export const crearContacto = async (datos) => {
  try {
    const res = await publicApi.post("/contactos", datos);
    return res.data;
  } catch (error) {
    console.error("❌ Error en crearContacto:", error);
    console.error("📊 Response Status:", error.response?.status);
    console.error("📊 Response Data:", error.response?.data);
    console.error("📊 Response Headers:", error.response?.headers);
    throw error;
  }
};

export const marcarRevisado = async (id) => {
  await api.put(`/contactos/${id}/estado/REVISADA`);
};

export const deshabilitarContacto = async (id) => {
  await api.put(`/contactos/${id}/estado/DESHABILITADA`);
};

