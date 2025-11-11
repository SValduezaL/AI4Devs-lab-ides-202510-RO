import multer from 'multer';
import path from 'path';
import { Request } from 'express';

/**
 * Configuración de almacenamiento para Multer
 * Los archivos se guardan en uploads/cvs/ con nombres únicos
 */
const storage = multer.diskStorage({
  destination: (req: Request, file: Express.Multer.File, cb: (error: Error | null, destination: string) => void) => {
    cb(null, 'uploads/cvs/');
  },
  filename: (req: Request, file: Express.Multer.File, cb: (error: Error | null, filename: string) => void) => {
    // Generar nombre único: timestamp + número aleatorio + extensión original
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, `cv-${uniqueSuffix}${ext}`);
  }
});

/**
 * Filtro de archivos: solo acepta PDF y DOCX
 */
const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedMimes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
    'application/msword' // .doc (por si acaso)
  ];

  const allowedExtensions = ['.pdf', '.docx', '.doc'];
  const fileExt = path.extname(file.originalname).toLowerCase();

  if (allowedMimes.includes(file.mimetype) || allowedExtensions.includes(fileExt)) {
    cb(null, true);
  } else {
    cb(new Error('Solo se permiten archivos PDF o DOCX'));
  }
};

/**
 * Configuración de Multer
 * - Límite de tamaño: 5MB
 * - Solo un archivo con el nombre 'cv'
 */
export const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB en bytes
  }
}).single('cv');

