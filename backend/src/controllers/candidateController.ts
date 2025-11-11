import { Request, Response } from 'express';
import prisma from '../index';
import { validateCandidateData } from '../utils/validation';

/**
 * Controlador para crear un nuevo candidato
 */
export async function createCandidate(req: Request, res: Response): Promise<void> {
  try {
    // Extraer datos del body
    const { firstName, lastName, email, phone, address, education, experience } = req.body;

    // Validar datos
    const validation = validateCandidateData({
      firstName,
      lastName,
      email,
      phone
    });

    if (!validation.isValid) {
      res.status(400).json({
        success: false,
        message: 'Error de validación',
        errors: validation.errors
      });
      return;
    }

    // Verificar que el email no exista ya
    const existingCandidate = await prisma.candidate.findUnique({
      where: { email: email.trim() }
    });

    if (existingCandidate) {
      res.status(409).json({
        success: false,
        message: 'El correo electrónico ya está registrado en el sistema'
      });
      return;
    }

    // Obtener la ruta del CV si se subió un archivo
    const cvPath = req.file ? req.file.path : null;

    // Crear el candidato en la base de datos
    const candidate = await prisma.candidate.create({
      data: {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone ? phone.trim() : null,
        address: address ? address.trim() : null,
        education: education ? education.trim() : null,
        experience: experience ? experience.trim() : null,
        cvPath: cvPath
      }
    });

    // Respuesta exitosa
    res.status(201).json({
      success: true,
      message: 'Candidato añadido exitosamente al sistema',
      data: {
        id: candidate.id,
        firstName: candidate.firstName,
        lastName: candidate.lastName,
        email: candidate.email,
        phone: candidate.phone,
        address: candidate.address,
        education: candidate.education,
        experience: candidate.experience,
        cvPath: candidate.cvPath,
        createdAt: candidate.createdAt,
        updatedAt: candidate.updatedAt
      }
    });
  } catch (error: any) {
    console.error('Error al crear candidato:', error);
    
    // Manejar errores específicos de Prisma
    if (error.code === 'P2002') {
      res.status(409).json({
        success: false,
        message: 'El correo electrónico ya está registrado en el sistema'
      });
      return;
    }

    // Error genérico
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor al procesar la solicitud',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
}

/**
 * Controlador para obtener todos los candidatos (útil para testing)
 */
export async function getCandidates(req: Request, res: Response): Promise<void> {
  try {
    const candidates = await prisma.candidate.findMany({
      orderBy: {
        createdAt: 'desc'
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        address: true,
        education: true,
        experience: true,
        cvPath: true,
        createdAt: true,
        updatedAt: true
      }
    });

    res.status(200).json({
      success: true,
      count: candidates.length,
      data: candidates
    });
  } catch (error: any) {
    console.error('Error al obtener candidatos:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener los candidatos',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
}

