import api from "./api";
import { jwtDecode } from "jwt-decode";

export const getUsuarios = async (page = 0) => {
  const res = await api.get(`/usuarios?page=${page}&size=10`);

  if (Array.isArray(res.data)) {
    return {
      content: res.data,
      totalPages: 1
    };
  }

  return res.data;
};

export const crearUsuario = async (datos) => {
  try {
    console.log("📤 Creando usuario:", datos);
    
    const token = localStorage.getItem("token");
    console.log("🔑 Token presente:", !!token);
    
    if (token) {
      try {
        const decoded = jwtDecode(token);
        console.log("👤 Usuario autenticado:", decoded.sub);
        console.log("🎯 Rol del usuario:", decoded.rol);
        console.log("🔓 Token completo decodificado:", JSON.stringify(decoded, null, 2));
      } catch (e) {
        console.error("⚠️ Error al decodificar token:", e.message);
      }
    } else {
      console.error("❌ NO HAY TOKEN EN LOCALSTORAGE");
    }
    
    console.log("🚀 Enviando POST a /usuarios con datos:", datos);
    const res = await api.post("/usuarios", datos);
    console.log("✅ Usuario creado:", res.data);
    return res.data;
  } catch (error) {
    console.error("❌ Error en crearUsuario:", error.message);
    console.error("📊 Status:", error.response?.status);
    console.error("📊 StatusText:", error.response?.statusText);
    console.error("📊 Data:", error.response?.data);
    console.error("📊 Request Headers:", error.config?.headers);
    console.error("📊 Request URL:", error.config?.url);
    console.error("📊 Request Method:", error.config?.method);
    console.log("\n💡 ANÁLISIS DEL ERROR 403:");
    console.log("- El token se envió:", error.config?.headers?.Authorization ? "✅ SÍ" : "❌ NO");
    console.log("- Status code es 403:", error.response?.status === 403 ? "✅ SÍ (Acceso denegado)" : "❌ NO");
    console.log("- El backend está rechazando la petición incluso con token válido");
    throw error;
  }
};

export const actualizarUsuario = async (id, datos) => {
  try {
    console.log("📝 Actualizando usuario:", id, datos);
    const res = await api.put(`/usuarios/${id}`, datos);
    console.log("✅ Usuario actualizado:", res.data);
    return res.data;
  } catch (error) {
    console.error("❌ Error en actualizarUsuario:", error);
    console.error("📊 Status:", error.response?.status);
    console.error("📊 Data:", error.response?.data);
    throw error;
  }
};

export const desactivarUsuario = async (id) => {
  await api.put(`/usuarios/${id}/desactivar`);
};

export const activarUsuario = async (id) => {
  await api.put(`/usuarios/${id}/activar`);
};

export const eliminarUsuario = async (id) => {
  await api.delete(`/usuarios/${id}`);
};
