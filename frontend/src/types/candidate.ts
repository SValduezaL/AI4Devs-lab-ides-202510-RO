/**
 * Tipos TypeScript para el sistema ATS
 */

export interface Candidate {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  address?: string | null;
  education?: string | null;
  experience?: string | null;
  cvPath?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CandidateFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  education: string;
  experience: string;
  cvFile: File | null;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: string[];
  error?: string;
}

export interface CandidateResponse extends ApiResponse<Candidate> {
  data: Candidate;
}

export interface CandidatesListResponse extends ApiResponse<Candidate[]> {
  count: number;
  data: Candidate[];
}

