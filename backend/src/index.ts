import { Request, Response, NextFunction } from 'express';
import express from 'express';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import candidateRoutes from './routes/candidateRoutes';

dotenv.config();
const prisma = new PrismaClient();

export const app = express();
export default prisma;

const port = process.env.PORT || 3010;

// Middleware base
// Configurar CORS para permitir requests desde el frontend
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// Parsear JSON en el body de las requests
app.use(express.json());

// Parsear form-data y urlencoded
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos desde uploads/
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Ruta de salud
app.get('/', (req, res) => {
  res.json({
    message: 'Hola LTI!',
    version: '1.0.0',
    endpoints: {
      candidates: '/api/candidates'
    }
  });
});

// Rutas de la API
app.use('/api/candidates', candidateRoutes);

// Manejo de rutas no encontradas
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

// Middleware de manejo de errores global
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', err.stack);
  
  // Si la respuesta ya fue enviada, delegar al manejador de errores por defecto
  if (res.headersSent) {
    return next(err);
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
  console.log(`📝 API disponible en http://localhost:${port}/api/candidates`);
});
