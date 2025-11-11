# Planificación de Tickets - Funcionalidad de Añadir Candidatos ATS

## TAREAS PREVIAS (Preparación del Entorno)

### Tarea Previa 1: Configuración de Base de Datos y Prisma
**Descripción:** Preparar el entorno de base de datos y configurar Prisma para trabajar con PostgreSQL.

**Subtareas:**
1. Verificar que el archivo `.env` existe en `backend/` con la variable `DATABASE_URL` configurada correctamente
   - Si no existe, crearlo con: `DATABASE_URL="postgresql://LTIdbUser:D1ymf8wyQEGthFR1E9xhCq@localhost:5432/LTIdb?schema=public"`
2. Verificar que Docker Compose está corriendo y la base de datos PostgreSQL está accesible
3. Actualizar el esquema de Prisma (`backend/prisma/schema.prisma`) con el modelo `Candidate`
4. Generar el cliente de Prisma: `npm run prisma:generate` en `backend/`
5. Crear y ejecutar la migración: `npx prisma migrate dev --name add_candidate_model`
6. Verificar que la migración se aplicó correctamente en la base de datos

**Criterios de Aceptación:**
- El modelo `Candidate` existe en el esquema de Prisma
- La migración se ejecutó sin errores
- El cliente de Prisma se generó correctamente
- La base de datos tiene la tabla `Candidate` creada

---

### Tarea Previa 2: Instalación de Dependencias del Backend
**Descripción:** Instalar todas las dependencias necesarias para el backend.

**Subtareas:**
1. Instalar `multer` y `@types/multer` para manejo de archivos
2. Instalar `cors` y `@types/cors` para habilitar CORS entre frontend y backend
3. Verificar que todas las dependencias se instalaron correctamente

**Criterios de Aceptación:**
- `multer` y sus tipos están instalados
- `cors` y sus tipos están instalados
- `package.json` refleja las nuevas dependencias
- No hay errores en la instalación

---

### Tarea Previa 3: Configuración de Estructura de Carpetas
**Descripción:** Crear la estructura de carpetas necesaria para organizar el código.

**Subtareas:**
1. Crear carpeta `backend/src/routes/` para las rutas de la API
2. Crear carpeta `backend/src/controllers/` para los controladores
3. Crear carpeta `backend/src/middleware/` para middleware personalizado
4. Crear carpeta `backend/src/utils/` para utilidades
5. Crear carpeta `backend/uploads/cvs/` para almacenar los CVs subidos
6. Crear carpeta `frontend/src/components/` para componentes React
7. Crear carpeta `frontend/src/pages/` para páginas/vistas
8. Crear carpeta `frontend/src/services/` para servicios API
9. Crear carpeta `frontend/src/types/` para definiciones de TypeScript

**Criterios de Aceptación:**
- Todas las carpetas están creadas
- La estructura es clara y organizada

---

## TICKET 1: DESARROLLO DEL BACKEND

### Descripción General
Desarrollar el backend necesario para procesar la información de candidatos ingresada en el formulario, incluyendo validación de datos, almacenamiento en base de datos y manejo de carga de archivos CV.

### Subtareas Detalladas

#### 1.1: Configuración de Middleware Base
**Archivo:** `backend/src/index.ts`

**Tareas:**
- Configurar `express.json()` para parsear JSON en requests
- Configurar `express.urlencoded()` para parsear form-data
- Configurar CORS para permitir requests desde `http://localhost:3000`
- Configurar middleware de manejo de errores mejorado
- Configurar middleware para servir archivos estáticos desde `uploads/`

**Criterios de Aceptación:**
- El servidor acepta JSON en el body de las requests
- CORS está configurado correctamente
- Los errores se manejan de forma consistente

---

#### 1.2: Configuración de Multer para Carga de Archivos
**Archivo:** `backend/src/middleware/upload.ts`

**Tareas:**
- Crear configuración de multer para almacenar archivos en `uploads/cvs/`
- Configurar filtro de archivos para aceptar solo PDF y DOCX
- Configurar límite de tamaño de archivo (ej: 5MB)
- Generar nombres únicos para los archivos subidos
- Manejar errores de carga de archivos

**Criterios de Aceptación:**
- Solo se aceptan archivos PDF y DOCX
- Los archivos se guardan con nombres únicos
- Se valida el tamaño máximo del archivo
- Los errores de carga se manejan apropiadamente

---

#### 1.3: Crear Controlador de Candidatos
**Archivo:** `backend/src/controllers/candidateController.ts`

**Tareas:**
- Crear función `createCandidate` que:
  - Valida los datos recibidos (nombre, apellido, email obligatorios)
  - Valida formato de email
  - Verifica que el email no exista ya en la base de datos
  - Guarda el CV si se proporcionó
  - Crea el candidato en la base de datos usando Prisma
  - Retorna respuesta JSON con el candidato creado o error apropiado
- Manejar errores de validación y de base de datos
- Retornar códigos HTTP apropiados (200, 400, 500)

**Criterios de Aceptación:**
- Los datos se validan correctamente
- El email debe ser único
- El candidato se crea en la base de datos
- Los errores se manejan y retornan apropiadamente
- El CV se guarda correctamente si se proporciona

---

#### 1.4: Crear Rutas de la API
**Archivo:** `backend/src/routes/candidateRoutes.ts`

**Tareas:**
- Crear ruta `POST /api/candidates` que:
  - Usa el middleware de multer para manejar el archivo CV
  - Llama al controlador `createCandidate`
  - Maneja errores de forma centralizada
- Opcionalmente crear ruta `GET /api/candidates` para listar candidatos (útil para testing)

**Criterios de Aceptación:**
- La ruta POST acepta form-data con campos y archivo
- La ruta responde correctamente a requests válidas
- Los errores se manejan apropiadamente

---

#### 1.5: Integrar Rutas en el Servidor Principal
**Archivo:** `backend/src/index.ts`

**Tareas:**
- Importar y usar las rutas de candidatos
- Configurar la ruta base `/api/candidates`
- Asegurar que el orden de middleware es correcto

**Criterios de Aceptación:**
- Las rutas están disponibles en `/api/candidates`
- El servidor inicia sin errores
- Las rutas responden correctamente

---

#### 1.6: Validaciones y Utilidades
**Archivo:** `backend/src/utils/validation.ts`

**Tareas:**
- Crear función para validar formato de email
- Crear función para validar campos obligatorios
- Crear función para validar formato de teléfono (opcional)
- Crear tipos TypeScript para las requests y responses

**Criterios de Aceptación:**
- Las validaciones funcionan correctamente
- Los tipos TypeScript están bien definidos

---

### Criterios de Aceptación del Ticket 1 (Backend)
- ✅ El backend acepta requests POST a `/api/candidates`
- ✅ Los datos del candidato se validan correctamente
- ✅ El candidato se guarda en la base de datos PostgreSQL
- ✅ Los CVs se pueden subir en formato PDF o DOCX
- ✅ Se manejan errores apropiadamente (email duplicado, validaciones, etc.)
- ✅ Las respuestas tienen códigos HTTP correctos
- ✅ CORS está configurado para permitir requests del frontend

---

## TICKET 2: DESARROLLO DEL FRONTEND

### Descripción General
Desarrollar la interfaz de usuario para el formulario de añadir candidato, incluyendo el dashboard del reclutador, validaciones del lado del cliente, carga de archivos y manejo de estados (éxito/error).

### Subtareas Detalladas

#### 2.1: Crear Estructura de Tipos TypeScript
**Archivo:** `frontend/src/types/candidate.ts`

**Tareas:**
- Definir interfaz `Candidate` con todos los campos
- Definir interfaz `CandidateFormData` para el formulario
- Definir tipos para las respuestas de la API

**Criterios de Aceptación:**
- Los tipos están bien definidos
- Los tipos coinciden con el backend

---

#### 2.2: Crear Servicio de API
**Archivo:** `frontend/src/services/api.ts` o `frontend/src/services/candidateService.ts`

**Tareas:**
- Crear función `createCandidate` que:
  - Construye FormData con los campos del formulario
  - Añade el archivo CV si existe
  - Hace POST request a `http://localhost:3010/api/candidates`
  - Maneja errores de red y del servidor
  - Retorna la respuesta o lanza error apropiado
- Configurar timeout y headers apropiados

**Criterios de Aceptación:**
- La función hace requests correctamente
- Los errores se manejan apropiadamente
- El FormData se construye correctamente

---

#### 2.3: Crear Componente de Dashboard del Reclutador
**Archivo:** `frontend/src/pages/RecruiterDashboard.tsx` o `frontend/src/components/RecruiterDashboard.tsx`

**Tareas:**
- Crear componente que muestre:
  - Título "Dashboard del Reclutador" o similar
  - Botón o enlace claramente visible "Añadir Nuevo Candidato"
  - Opcionalmente: lista de candidatos existentes
- El botón debe navegar o mostrar el formulario de añadir candidato
- Diseño moderno y profesional

**Criterios de Aceptación:**
- El dashboard es accesible desde la página principal
- El botón de añadir candidato es claramente visible
- El diseño es intuitivo y profesional

---

#### 2.4: Crear Componente de Formulario de Candidato
**Archivo:** `frontend/src/components/CandidateForm.tsx`

**Tareas:**
- Crear formulario con los siguientes campos:
  - Nombre (firstName) - obligatorio, texto
  - Apellido (lastName) - obligatorio, texto
  - Correo electrónico (email) - obligatorio, email
  - Teléfono (phone) - opcional, texto
  - Dirección (address) - opcional, textarea
  - Educación (education) - opcional, textarea
  - Experiencia laboral (experience) - opcional, textarea
  - CV (cvFile) - opcional, input file (acepta PDF y DOCX)
- Cada campo debe tener label apropiado
- Campos obligatorios deben estar marcados
- Diseño responsive y accesible

**Criterios de Aceptación:**
- Todos los campos están presentes
- El formulario es responsive
- Los campos obligatorios están marcados
- El input de archivo acepta solo PDF y DOCX

---

#### 2.5: Implementar Validaciones del Formulario
**Archivo:** `frontend/src/components/CandidateForm.tsx`

**Tareas:**
- Validar que nombre y apellido no estén vacíos
- Validar formato de email (regex o validación HTML5)
- Validar que el archivo CV sea PDF o DOCX si se proporciona
- Validar tamaño máximo del archivo (ej: 5MB)
- Mostrar mensajes de error debajo de cada campo
- Deshabilitar el botón de envío si hay errores de validación
- Validación en tiempo real (onBlur) y al enviar

**Criterios de Aceptación:**
- Las validaciones funcionan correctamente
- Los mensajes de error son claros
- El botón de envío se deshabilita con errores
- El formato de email se valida correctamente

---

#### 2.6: Implementar Manejo de Estado y Envío
**Archivo:** `frontend/src/components/CandidateForm.tsx`

**Tareas:**
- Usar `useState` para manejar los valores del formulario
- Usar `useState` para manejar errores de validación
- Usar `useState` para manejar estado de carga (loading)
- Implementar función `handleSubmit` que:
  - Previene el comportamiento por defecto
  - Valida todos los campos
  - Si es válido, llama al servicio de API
  - Muestra estado de carga durante el envío
  - Maneja éxito y error
- Resetear el formulario después de envío exitoso

**Criterios de Aceptación:**
- El estado se maneja correctamente
- El formulario se envía correctamente
- El estado de carga se muestra durante el envío
- El formulario se resetea después de éxito

---

#### 2.7: Implementar Mensajes de Confirmación y Error
**Archivo:** `frontend/src/components/CandidateForm.tsx`

**Tareas:**
- Mostrar mensaje de éxito cuando el candidato se añade correctamente:
  - "Candidato añadido exitosamente al sistema"
  - Opcionalmente: mostrar detalles del candidato añadido
- Mostrar mensajes de error apropiados:
  - Errores de validación (campos vacíos, email inválido, etc.)
  - Errores de red (conexión fallida)
  - Errores del servidor (email duplicado, error 500, etc.)
- Los mensajes deben ser claros y accesibles
- Los mensajes deben desaparecer después de unos segundos o al hacer clic

**Criterios de Aceptación:**
- Los mensajes de éxito se muestran correctamente
- Los mensajes de error son claros y específicos
- Los mensajes son accesibles (ARIA labels si es necesario)

---

#### 2.8: Integrar Componentes en la Aplicación Principal
**Archivo:** `frontend/src/App.tsx`

**Tareas:**
- Importar y usar el componente de Dashboard
- Configurar routing si es necesario (o usar estado para mostrar formulario)
- Asegurar que la aplicación muestra el dashboard por defecto
- Opcionalmente: añadir navegación entre dashboard y formulario

**Criterios de Aceptación:**
- La aplicación muestra el dashboard al iniciar
- Se puede navegar al formulario desde el dashboard
- La aplicación funciona correctamente

---

#### 2.9: Estilos y Diseño
**Archivos:** `frontend/src/components/CandidateForm.css`, `frontend/src/pages/RecruiterDashboard.css`, etc.

**Tareas:**
- Crear estilos modernos y profesionales
- Asegurar diseño responsive (móvil, tablet, desktop)
- Usar colores y tipografía consistentes
- Asegurar accesibilidad (contraste, tamaños de fuente, etc.)
- Hacer que el formulario sea intuitivo y fácil de usar

**Criterios de Aceptación:**
- El diseño es moderno y profesional
- Es responsive en diferentes tamaños de pantalla
- Es accesible (cumple estándares básicos de accesibilidad)

---

### Criterios de Aceptación del Ticket 2 (Frontend)
- ✅ El dashboard del reclutador es accesible desde la página principal
- ✅ Hay un botón o enlace claramente visible para añadir candidato
- ✅ El formulario incluye todos los campos necesarios
- ✅ Las validaciones funcionan correctamente
- ✅ Se puede cargar un CV en formato PDF o DOCX
- ✅ Se muestran mensajes de confirmación al añadir candidato exitosamente
- ✅ Se muestran mensajes de error apropiados en caso de problemas
- ✅ La interfaz es intuitiva y fácil de usar
- ✅ El diseño es responsive y accesible

---

## TICKET 3: BASE DE DATOS Y MIGRACIONES

### Descripción General
Asegurar que el modelo de datos está correctamente definido, las migraciones se ejecutan correctamente y la base de datos está lista para almacenar candidatos.

### Subtareas Detalladas

#### 3.1: Definir Modelo de Datos en Prisma
**Archivo:** `backend/prisma/schema.prisma`

**Tareas:**
- Definir modelo `Candidate` con los siguientes campos:
  - `id`: Int, autoincremental, primary key
  - `firstName`: String, obligatorio
  - `lastName`: String, obligatorio
  - `email`: String, único, obligatorio
  - `phone`: String, opcional
  - `address`: String, opcional
  - `education`: String, opcional
  - `experience`: String, opcional
  - `cvPath`: String, opcional (ruta al archivo CV)
  - `createdAt`: DateTime, automático
  - `updatedAt`: DateTime, automático
- Asegurar que los tipos de datos son apropiados
- Añadir índices si es necesario (ej: índice en email para búsquedas rápidas)

**Criterios de Aceptación:**
- El modelo está bien definido
- Los tipos de datos son apropiados
- El email es único

---

#### 3.2: Generar Cliente de Prisma
**Tarea:**
- Ejecutar `npm run prisma:generate` en `backend/`
- Verificar que el cliente se generó correctamente
- Verificar que los tipos TypeScript están disponibles

**Criterios de Aceptación:**
- El cliente de Prisma se generó sin errores
- Los tipos TypeScript están disponibles

---

#### 3.3: Crear Migración de Base de Datos
**Tarea:**
- Ejecutar `npx prisma migrate dev --name add_candidate_model` en `backend/`
- Verificar que la migración se creó en `backend/prisma/migrations/`
- Revisar el SQL generado para asegurar que es correcto

**Criterios de Aceptación:**
- La migración se creó correctamente
- El SQL generado es correcto
- No hay errores en la creación de la migración

---

#### 3.4: Aplicar Migración a la Base de Datos
**Tarea:**
- Verificar que Docker Compose está corriendo
- Verificar que PostgreSQL está accesible
- La migración se aplica automáticamente con `prisma migrate dev`
- Verificar que la tabla `Candidate` existe en la base de datos
- Verificar que la tabla tiene todas las columnas correctas

**Criterios de Aceptación:**
- La migración se aplicó sin errores
- La tabla `Candidate` existe en la base de datos
- Todas las columnas están presentes y con los tipos correctos
- El índice único en email está creado

---

#### 3.5: Verificar Integridad de Datos
**Tarea:**
- Probar insertar un candidato manualmente (opcional, usando Prisma Studio)
- Verificar que las restricciones funcionan (email único, campos obligatorios)
- Verificar que los timestamps se generan automáticamente

**Criterios de Aceptación:**
- Las restricciones funcionan correctamente
- Los timestamps se generan automáticamente
- No se pueden insertar emails duplicados

---

### Criterios de Aceptación del Ticket 3 (Base de Datos)
- ✅ El modelo `Candidate` está definido en Prisma
- ✅ La migración se creó y aplicó correctamente
- ✅ La tabla `Candidate` existe en PostgreSQL
- ✅ Todas las columnas tienen los tipos correctos
- ✅ El email es único (constraint)
- ✅ El cliente de Prisma se generó correctamente
- ✅ Se pueden realizar operaciones CRUD en la tabla

---

## RESUMEN DE DEPENDENCIAS A INSTALAR

### Backend:
- `multer` - Para manejo de archivos
- `@types/multer` - Tipos TypeScript para multer
- `cors` - Para habilitar CORS
- `@types/cors` - Tipos TypeScript para cors

### Frontend:
- (Opcional) `react-router-dom` - Si se quiere usar routing
- (Opcional) Librerías de UI como `react-hook-form` para formularios más robustos

---

## ORDEN DE EJECUCIÓN RECOMENDADO

1. **Tareas Previas:**
   - Tarea Previa 1: Configuración de Base de Datos y Prisma
   - Tarea Previa 2: Instalación de Dependencias del Backend
   - Tarea Previa 3: Configuración de Estructura de Carpetas

2. **Tickets:**
   - Ticket 3: Base de Datos y Migraciones (debe ir primero para que el backend tenga el modelo)
   - Ticket 1: Desarrollo del Backend
   - Ticket 2: Desarrollo del Frontend

---

## NOTAS ADICIONALES

- Asegurar que el archivo `.env` en `backend/` tiene la `DATABASE_URL` correcta
- Crear carpeta `uploads/cvs/` en `backend/` y añadirla a `.gitignore` si es necesario
- Considerar añadir validaciones adicionales según necesidades del negocio
- Considerar añadir logging para debugging
- Considerar añadir tests unitarios e integración (opcional pero recomendado)

