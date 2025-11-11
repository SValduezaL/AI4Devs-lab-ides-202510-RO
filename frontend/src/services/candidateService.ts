import { CandidateFormData, CandidateResponse, CandidatesListResponse } from '../types/candidate';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3010';

/**
 * Servicio para interactuar con la API de candidatos
 */
export class CandidateService {
  /**
   * Crea un nuevo candidato
   * @param formData - Datos del formulario del candidato
   * @returns Promise con la respuesta de la API
   */
  static async createCandidate(formData: CandidateFormData): Promise<CandidateResponse> {
    try {
      // Crear FormData para enviar datos y archivo
      const data = new FormData();
      
      data.append('firstName', formData.firstName.trim());
      data.append('lastName', formData.lastName.trim());
      data.append('email', formData.email.trim().toLowerCase());
      
      if (formData.phone) {
        data.append('phone', formData.phone.trim());
      }
      if (formData.address) {
        data.append('address', formData.address.trim());
      }
      if (formData.education) {
        data.append('education', formData.education.trim());
      }
      if (formData.experience) {
        data.append('experience', formData.experience.trim());
      }
      if (formData.cvFile) {
        data.append('cv', formData.cvFile);
      }

      const response = await fetch(`${API_BASE_URL}/api/candidates`, {
        method: 'POST',
        body: data,
      });

      const result = await response.json();

      if (!response.ok) {
        // Si hay errores de validación o del servidor
        throw new Error(result.message || 'Error al crear el candidato');
      }

      return result;
    } catch (error: any) {
      // Manejar errores de red
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('Error de conexión con el servidor. Por favor, verifica que el servidor esté corriendo.');
      }
      throw error;
    }
  }

  /**
   * Obtiene todos los candidatos (útil para testing)
   * @returns Promise con la lista de candidatos
   */
  static async getCandidates(): Promise<CandidatesListResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/candidates`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Error al obtener los candidatos');
      }

      return result;
    } catch (error: any) {
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('Error de conexión con el servidor. Por favor, verifica que el servidor esté corriendo.');
      }
      throw error;
    }
  }
}

