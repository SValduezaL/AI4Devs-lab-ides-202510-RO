import React, { useState, ChangeEvent, FormEvent } from 'react';
import { CandidateFormData } from '../types/candidate';
import { CandidateService } from '../services/candidateService';
import './CandidateForm.css';

interface CandidateFormProps {
  onSuccess?: () => void;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  cvFile?: string;
}

const CandidateForm: React.FC<CandidateFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState<CandidateFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    education: '',
    experience: '',
    cvFile: null,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  /**
   * Valida el formato de email
   */
  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  /**
   * Valida un campo individual
   */
  const validateField = (name: string, value: string | File | null): string | undefined => {
    switch (name) {
      case 'firstName':
        if (!value || (typeof value === 'string' && value.trim().length === 0)) {
          return 'El nombre es obligatorio';
        }
        break;
      case 'lastName':
        if (!value || (typeof value === 'string' && value.trim().length === 0)) {
          return 'El apellido es obligatorio';
        }
        break;
      case 'email':
        if (!value || (typeof value === 'string' && value.trim().length === 0)) {
          return 'El correo electrónico es obligatorio';
        } else if (typeof value === 'string' && !isValidEmail(value)) {
          return 'El formato del correo electrónico no es válido';
        }
        break;
      case 'phone':
        // El teléfono es opcional, pero si se proporciona, debe tener un formato válido
        if (value && typeof value === 'string' && value.trim().length > 0) {
          // eslint-disable-next-line no-useless-escape
          const phoneRegex = /^[\d\s\-+()]+$/;
          if (!phoneRegex.test(value)) {
            return 'El formato del teléfono no es válido';
          }
        }
        break;
      case 'cvFile':
        if (value && value instanceof File) {
          const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
          const allowedExtensions = ['.pdf', '.docx'];
          const fileExt = value.name.toLowerCase().substring(value.name.lastIndexOf('.'));
          
          if (!allowedTypes.includes(value.type) && !allowedExtensions.includes(fileExt)) {
            return 'Solo se permiten archivos PDF o DOCX';
          }
          if (value.size > 5 * 1024 * 1024) {
            return 'El archivo es demasiado grande. El tamaño máximo permitido es 5MB';
          }
        }
        break;
    }
    return undefined;
  };

  /**
   * Maneja el cambio en los campos del formulario
   */
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Validar en tiempo real y limpiar error si existe
    if (errors[name as keyof FormErrors]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
    
    // Limpiar mensajes al cambiar campos
    if (successMessage) setSuccessMessage(null);
    if (errorMessage) setErrorMessage(null);
  };

  /**
   * Maneja el cambio en el input de archivo
   */
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({ ...prev, cvFile: file }));
    
    // Validar archivo
    if (file) {
      const error = validateField('cvFile', file);
      setErrors(prev => ({ ...prev, cvFile: error }));
    } else {
      setErrors(prev => ({ ...prev, cvFile: undefined }));
    }
    
    // Limpiar mensajes
    if (successMessage) setSuccessMessage(null);
    if (errorMessage) setErrorMessage(null);
  };

  /**
   * Valida todo el formulario
   */
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    newErrors.firstName = validateField('firstName', formData.firstName);
    newErrors.lastName = validateField('lastName', formData.lastName);
    newErrors.email = validateField('email', formData.email);
    newErrors.phone = validateField('phone', formData.phone);
    if (formData.cvFile) {
      newErrors.cvFile = validateField('cvFile', formData.cvFile);
    }
    
    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error !== undefined);
  };

  /**
   * Maneja el envío del formulario
   */
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Limpiar mensajes previos
    setSuccessMessage(null);
    setErrorMessage(null);
    
    // Validar formulario
    if (!validateForm()) {
      setErrorMessage('Por favor, corrige los errores en el formulario');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const response = await CandidateService.createCandidate(formData);
      
      if (response.success) {
        setSuccessMessage(response.message || 'Candidato añadido exitosamente al sistema');
        
        // Resetear formulario
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          address: '',
          education: '',
          experience: '',
          cvFile: null,
        });
        setErrors({});
        
        // Llamar callback de éxito si existe
        if (onSuccess) {
          setTimeout(() => {
            onSuccess();
          }, 2000);
        }
      }
    } catch (error: any) {
      setErrorMessage(error.message || 'Error al añadir el candidato. Por favor, intenta nuevamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="candidate-form-container">
      <h2>Añadir Nuevo Candidato</h2>
      
      {successMessage && (
        <div className="alert alert-success" role="alert">
          ✅ {successMessage}
        </div>
      )}
      
      {errorMessage && (
        <div className="alert alert-error" role="alert">
          ❌ {errorMessage}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="candidate-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="firstName">
              Nombre <span className="required">*</span>
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              onBlur={() => {
                const error = validateField('firstName', formData.firstName);
                setErrors(prev => ({ ...prev, firstName: error }));
              }}
              className={errors.firstName ? 'error' : ''}
              disabled={isSubmitting}
            />
            {errors.firstName && <span className="error-message">{errors.firstName}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="lastName">
              Apellido <span className="required">*</span>
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              onBlur={() => {
                const error = validateField('lastName', formData.lastName);
                setErrors(prev => ({ ...prev, lastName: error }));
              }}
              className={errors.lastName ? 'error' : ''}
              disabled={isSubmitting}
            />
            {errors.lastName && <span className="error-message">{errors.lastName}</span>}
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email">
              Correo Electrónico <span className="required">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={() => {
                const error = validateField('email', formData.email);
                setErrors(prev => ({ ...prev, email: error }));
              }}
              className={errors.email ? 'error' : ''}
              disabled={isSubmitting}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="phone">Teléfono</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              onBlur={() => {
                const error = validateField('phone', formData.phone);
                setErrors(prev => ({ ...prev, phone: error }));
              }}
              className={errors.phone ? 'error' : ''}
              disabled={isSubmitting}
            />
            {errors.phone && <span className="error-message">{errors.phone}</span>}
          </div>
        </div>
        
        <div className="form-group">
          <label htmlFor="address">Dirección</label>
          <textarea
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            rows={3}
            disabled={isSubmitting}
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="education">Educación</label>
          <textarea
            id="education"
            name="education"
            value={formData.education}
            onChange={handleChange}
            rows={4}
            placeholder="Ej: Licenciatura en Ingeniería Informática, Universidad XYZ, 2015-2019"
            disabled={isSubmitting}
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="experience">Experiencia Laboral</label>
          <textarea
            id="experience"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            rows={4}
            placeholder="Ej: Desarrollador Full Stack en Empresa ABC, 2020-2023"
            disabled={isSubmitting}
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="cvFile">CV (PDF o DOCX)</label>
          <input
            type="file"
            id="cvFile"
            name="cvFile"
            accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={handleFileChange}
            onBlur={() => {
              if (formData.cvFile) {
                const error = validateField('cvFile', formData.cvFile);
                setErrors(prev => ({ ...prev, cvFile: error }));
              }
            }}
            className={errors.cvFile ? 'error' : ''}
            disabled={isSubmitting}
          />
          {errors.cvFile && <span className="error-message">{errors.cvFile}</span>}
          {formData.cvFile && !errors.cvFile && (
            <span className="file-info">📄 Archivo seleccionado: {formData.cvFile.name}</span>
          )}
        </div>
        
        <div className="form-actions">
          <button
            type="submit"
            className="btn-primary"
            disabled={isSubmitting || Object.values(errors).some(error => error !== undefined)}
          >
            {isSubmitting ? '⏳ Enviando...' : '💾 Guardar Candidato'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CandidateForm;

