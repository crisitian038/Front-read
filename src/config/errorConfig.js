/**
 * Configuración centralizada de manejo de errores
 */

export const ErrorConfig = {
  // Mensajes personalizados por código de error
  messages: {
    400: "Solicitud inválida. Verifica los datos enviados.",
    401: "No autenticado. Por favor, inicia sesión.",
    403: "Acceso denegado. No tienes permisos para acceder.",
    404: "Recurso no encontrado. La página no existe.",
    500: "Error del servidor. Intenta más tarde.",
    503: "Servidor no disponible. Intenta más tarde.",
    CONNECTION_ERROR: "No hay conexión con el servidor. Verifica tu conexión.",
    TIMEOUT: "La solicitud tardó demasiado. Intenta nuevamente.",
  },

  // Emojis para cada tipo de error
  icons: {
    400: "⚠️",
    401: "🔐",
    403: "🚫",
    404: "🔍",
    500: "💥",
    503: "🔧",
    CONNECTION_ERROR: "🌐",
    TIMEOUT: "⏱️",
  },

  // Colores para cada tipo de error
  colors: {
    warning: "#F59E0B",
    error: "#EF4444",
    critical: "#9D2449",
  },
};

/**
 * Obtener mensaje de error personalizado
 */
export const getErrorMessage = (statusOrError) => {
  if (typeof statusOrError === "number") {
    return ErrorConfig.messages[statusOrError] || "Error desconocido";
  }
  return statusOrError || "Error desconocido";
};

/**
 * Obtener icono de error
 */
export const getErrorIcon = (statusOrError) => {
  if (typeof statusOrError === "number") {
    return ErrorConfig.icons[statusOrError] || "❌";
  }
  return "❌";
};

/**
 * Redirigir a página de error
 */
export const redirectToError = (navigate, status, message) => {
  navigate("/error", {
    state: {
      status,
      message,
    },
  });
};
