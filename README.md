# LTI - Sistema de Seguimiento de Talento (ATS)

Este proyecto es una aplicación full-stack para la gestión de candidatos en un sistema ATS (Applicant Tracking System). Incluye un frontend en React y un backend en Express usando Prisma como ORM. El frontend se inicia con Create React App y el backend está escrito en TypeScript.

## 🎯 Funcionalidades

### Funcionalidad Principal: Añadir Candidatos

El sistema permite a los reclutadores añadir candidatos al sistema ATS con las siguientes características:

- ✅ **Dashboard del Reclutador**: Interfaz intuitiva con acceso rápido para añadir candidatos
- ✅ **Formulario Completo**: Captura de información del candidato (nombre, apellido, email, teléfono, dirección, educación, experiencia)
- ✅ **Carga de CVs**: Soporte para archivos PDF y DOCX (máximo 5MB)
- ✅ **Validaciones**: Validación en tiempo real de campos obligatorios y formatos
- ✅ **Mensajes de Confirmación**: Feedback claro al usuario sobre el éxito o error de las operaciones
- ✅ **Diseño Responsive**: Funciona correctamente en dispositivos móviles, tablets y desktop

## 📁 Estructura del Proyecto

```
AI4Devs-lab-ides-202510-RO/
├── backend/                 # Servidor Express con TypeScript
│   ├── src/
│   │   ├── controllers/     # Controladores de la API
│   │   │   └── candidateController.ts
│   │   ├── middleware/      # Middleware personalizado
│   │   │   └── upload.ts   # Configuración de Multer para archivos
│   │   ├── routes/          # Rutas de la API
│   │   │   └── candidateRoutes.ts
│   │   ├── utils/           # Utilidades
│   │   │   └── validation.ts
│   │   └── index.ts         # Punto de entrada del servidor
│   ├── prisma/
│   │   ├── schema.prisma    # Esquema de Prisma
│   │   └── migrations/      # Migraciones de base de datos
│   ├── uploads/
│   │   └── cvs/             # Almacenamiento de CVs subidos
│   ├── .env                  # Variables de entorno
│   └── package.json
├── frontend/                # Aplicación React con TypeScript
│   ├── src/
│   │   ├── components/      # Componentes React
│   │   │   └── CandidateForm.tsx
│   │   ├── pages/           # Páginas/Vistas
│   │   │   └── RecruiterDashboard.tsx
│   │   ├── services/        # Servicios API
│   │   │   └── candidateService.ts
│   │   ├── types/           # Definiciones TypeScript
│   │   │   └── candidate.ts
│   │   └── App.tsx
│   └── package.json
├── docker-compose.yml       # Configuración de Docker para PostgreSQL
└── README.md
```

## 🚀 Primeros Pasos

### Prerrequisitos

- Node.js (v16 o superior)
- npm o yarn
- Docker Desktop (para la base de datos PostgreSQL)
- Git

### Instalación

1. **Clona el repositorio:**
```bash
git clone <url-del-repositorio>
cd AI4Devs-lab-ides-202510-RO
```

2. **Instala las dependencias del backend:**
```bash
cd backend
npm install
```

3. **Instala las dependencias del frontend:**
```bash
cd ../frontend
npm install
```

### Configuración de la Base de Datos

1. **Inicia Docker Desktop** (asegúrate de que esté corriendo)

2. **Inicia el contenedor de PostgreSQL:**
```bash
# Desde la raíz del proyecto
docker-compose up -d
```

Esto iniciará PostgreSQL en el puerto **5433** (para evitar conflictos con instalaciones locales).

3. **Configura las variables de entorno del backend:**
```bash
cd backend
```

Crea o verifica el archivo `.env` con el siguiente contenido:
```
DATABASE_URL="postgresql://LTIdbUser:D1ymf8wyQEGthFR1E9xhCq@localhost:5433/LTIdb?schema=public"
```

4. **Genera el cliente de Prisma:**
```bash
npm run prisma:generate
```

5. **Ejecuta las migraciones:**
```bash
npx prisma migrate dev
```

Esto creará la tabla `Candidate` en la base de datos.

### Ejecutar la Aplicación

#### Backend

1. **Compila el backend:**
```bash
cd backend
npm run build
```

2. **Inicia el servidor en modo desarrollo:**
```bash
npm run dev
```

El servidor estará disponible en `http://localhost:3010`

#### Frontend

1. **En una nueva terminal, inicia el frontend:**
```bash
cd frontend
npm start
```

El frontend estará disponible en `http://localhost:3000`

## 📡 API Endpoints

### POST `/api/candidates`
Crea un nuevo candidato.

**Request (form-data):**
- `firstName` (string, requerido): Nombre del candidato
- `lastName` (string, requerido): Apellido del candidato
- `email` (string, requerido): Correo electrónico (debe ser único)
- `phone` (string, opcional): Teléfono
- `address` (string, opcional): Dirección
- `education` (string, opcional): Educación
- `experience` (string, opcional): Experiencia laboral
- `cv` (file, opcional): Archivo CV (PDF o DOCX, máximo 5MB)

**Response (201):**
```json
{
  "success": true,
  "message": "Candidato añadido exitosamente al sistema",
  "data": {
    "id": 1,
    "firstName": "Juan",
    "lastName": "Pérez",
    "email": "juan@example.com",
    ...
  }
}
```

### GET `/api/candidates`
Obtiene todos los candidatos (útil para testing).

**Response (200):**
```json
{
  "success": true,
  "count": 10,
  "data": [...]
}
```

## 🗄️ Base de Datos

### Modelo Candidate

```prisma
model Candidate {
  id          Int      @id @default(autoincrement())
  firstName   String
  lastName    String
  email       String   @unique
  phone       String?
  address     String?
  education   String?
  experience  String?
  cvPath      String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

### Conexión a PostgreSQL

**Detalles de conexión:**
- Host: `localhost`
- Port: `5433` (puerto externo, interno del contenedor es 5432)
- User: `LTIdbUser`
- Password: `D1ymf8wyQEGthFR1E9xhCq`
- Database: `LTIdb`

## 🛠️ Scripts Disponibles

### Backend

- `npm run dev`: Inicia el servidor en modo desarrollo con hot-reload
- `npm run build`: Compila TypeScript a JavaScript
- `npm start`: Inicia el servidor en modo producción
- `npm test`: Ejecuta los tests
- `npm run prisma:generate`: Genera el cliente de Prisma
- `npx prisma migrate dev`: Crea y aplica migraciones

### Frontend

- `npm start`: Inicia la aplicación en modo desarrollo
- `npm run build`: Construye la aplicación para producción
- `npm test`: Ejecuta los tests

## 🔒 Validaciones Implementadas

### Frontend
- Validación de campos obligatorios (nombre, apellido, email)
- Validación de formato de email
- Validación de formato de teléfono (opcional)
- Validación de tipo y tamaño de archivo CV (PDF/DOCX, máximo 5MB)
- Validación en tiempo real (onBlur)

### Backend
- Validación de datos antes de insertar en la base de datos
- Verificación de email único
- Validación de tipo y tamaño de archivo
- Manejo de errores con códigos HTTP apropiados

## 📝 Notas Importantes

- El puerto de PostgreSQL es **5433** (no 5432) para evitar conflictos con instalaciones locales
- Los archivos CV se almacenan en `backend/uploads/cvs/`
- El backend sirve archivos estáticos desde `/uploads`
- CORS está configurado para permitir requests desde `http://localhost:3000`

## 🐳 Docker

### Iniciar el contenedor
```bash
docker-compose up -d
```

### Detener el contenedor
```bash
docker-compose down
```

### Ver logs del contenedor
```bash
docker-compose logs -f db
```

## 🧪 Testing

Para probar la funcionalidad:

1. Asegúrate de que el backend y frontend estén corriendo
2. Abre `http://localhost:3000` en tu navegador
3. Haz clic en "Añadir Nuevo Candidato"
4. Completa el formulario y envía

## 📚 Tecnologías Utilizadas

- **Frontend**: React 18, TypeScript, CSS3
- **Backend**: Node.js, Express, TypeScript
- **Base de Datos**: PostgreSQL
- **ORM**: Prisma
- **File Upload**: Multer
- **Containerización**: Docker, Docker Compose

## 📄 Licencia

Ver archivo LICENSE.md para más información.

---

**Versión**: 1.0.0  
**Última actualización**: Noviembre 2025
