import { Router, Request, Response, NextFunction } from 'express';
import { createCandidate, getCandidates } from '../controllers/candidateController';
import { upload } from '../middleware/upload';

const router = Router();

/**
 * Middleware para manejar errores de Multer
 */
const handleMulterError = (err: any, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof Error) {
    if (err.message === 'Solo se permiten archivos PDF o DOCX') {
      res.status(400).json({
        success: false,
        message: 'Error al cargar el archivo',
        error: 'Solo se permiten archivos PDF o DOCX'
      });
      return;
    }
    // Verificar código de error de Multer (LIMIT_FILE_SIZE)
    if ((err as any).code === 'LIMIT_FILE_SIZE') {
      res.status(400).json({
        success: false,
        message: 'Error al cargar el archivo',
        error: 'El archivo es demasiado grande. El tamaño máximo permitido es 5MB'
      });
      return;
    }
  }
  next(err);
};

/**
 * Ruta POST /api/candidates
 * Crea un nuevo candidato
 * Acepta form-data con campos y archivo CV opcional
 */
router.post(
  '/',
  (req: Request, res: Response, next: NextFunction) => {
    upload(req, res, (err: any) => {
      if (err) {
        return handleMulterError(err, req, res, next);
      }
      next();
    });
  },
  createCandidate
);

/**
 * Ruta GET /api/candidates
 * Obtiene todos los candidatos (útil para testing)
 */
router.get('/', getCandidates);

export default router;

