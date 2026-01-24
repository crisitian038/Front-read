/**
 * Validaciones centralizadas para formularios
 */

export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validatePhoneNumber = (phone) => {
  const regex = /^\d{10}$/;
  return regex.test(phone.replace(/\D/g, ""));
};

export const validateURL = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const validateNotEmpty = (value) => {
  return value && value.trim().length > 0;
};

export const getValidationError = (field, validation) => {
  const errors = {
    email: "El correo electrónico no es válido",
    password: "La contraseña debe tener al menos 6 caracteres",
    phoneNumber: "El número de teléfono no es válido",
    url: "La URL no es válida",
    required: "Este campo es requerido",
  };

  return errors[validation] || errors.required;
};
