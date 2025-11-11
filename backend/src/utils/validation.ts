/**
 * Utilidades de validación para el sistema ATS
 */

/**
 * Valida el formato de un email
 * @param email - Email a validar
 * @returns true si el email es válido, false en caso contrario
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Valida que un campo obligatorio no esté vacío
 * @param value - Valor a validar
 * @param fieldName - Nombre del campo para mensajes de error
 * @returns true si el campo tiene valor, false en caso contrario
 */
export function isRequired(value: any, fieldName: string): boolean {
  if (value === null || value === undefined) {
    return false;
  }
  if (typeof value === 'string' && value.trim().length === 0) {
    return false;
  }
  return true;
}

/**
 * Valida el formato de un teléfono (opcional)
 * @param phone - Teléfono a validar
 * @returns true si el teléfono es válido o está vacío, false en caso contrario
 */
export function isValidPhone(phone?: string): boolean {
  if (!phone || phone.trim().length === 0) {
    return true; // El teléfono es opcional
  }
  // Formato básico: permite números, espacios, guiones, paréntesis y el símbolo +
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  return phoneRegex.test(phone);
}

/**
 * Valida los datos de un candidato
 * @param data - Datos del candidato a validar
 * @returns Objeto con isValid (boolean) y errors (array de strings)
 */
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export function validateCandidateData(data: {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
}): ValidationResult {
  const errors: string[] = [];

  // Validar nombre
  if (!isRequired(data.firstName, 'firstName')) {
    errors.push('El nombre es obligatorio');
  }

  // Validar apellido
  if (!isRequired(data.lastName, 'lastName')) {
    errors.push('El apellido es obligatorio');
  }

  // Validar email
  if (!isRequired(data.email, 'email')) {
    errors.push('El correo electrónico es obligatorio');
  } else if (!isValidEmail(data.email!)) {
    errors.push('El formato del correo electrónico no es válido');
  }

  // Validar teléfono (opcional)
  if (data.phone && !isValidPhone(data.phone)) {
    errors.push('El formato del teléfono no es válido');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

