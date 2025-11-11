# Frontend - Sistema ATS (LTI)

Aplicación React con TypeScript para el sistema de gestión de talento (ATS). Permite a los reclutadores añadir y gestionar candidatos de manera eficiente.

## 🎯 Funcionalidades

-   **Dashboard del Reclutador**: Interfaz principal con acceso rápido para añadir candidatos
-   **Formulario de Candidatos**: Formulario completo con validaciones en tiempo real
-   **Carga de CVs**: Soporte para archivos PDF y DOCX
-   **Validaciones**: Validación de campos obligatorios, formatos de email y teléfono
-   **Mensajes de Feedback**: Mensajes claros de éxito y error
-   **Diseño Responsive**: Adaptado para móviles, tablets y desktop

## 📁 Estructura del Proyecto

```
frontend/
├── src/
│   ├── components/          # Componentes React reutilizables
│   │   ├── CandidateForm.tsx
│   │   └── CandidateForm.css
│   ├── pages/              # Páginas/Vistas
│   │   ├── RecruiterDashboard.tsx
│   │   └── RecruiterDashboard.css
│   ├── services/           # Servicios para comunicación con la API
│   │   └── candidateService.ts
│   ├── types/              # Definiciones de tipos TypeScript
│   │   └── candidate.ts
│   ├── App.tsx             # Componente principal
│   ├── App.css
│   └── index.tsx           # Punto de entrada
├── public/                 # Archivos estáticos
└── package.json
```

## 🚀 Inicio Rápido

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm start
```

La aplicación se abrirá en [http://localhost:3000](http://localhost:3000)

### Build de Producción

```bash
npm run build
```

Esto crea una carpeta `build` con la aplicación optimizada para producción.

## 📦 Scripts Disponibles

### `npm start`

Inicia la aplicación en modo desarrollo. La página se recarga automáticamente cuando haces cambios.

### `npm test`

Ejecuta los tests en modo interactivo.

### `npm run build`

Construye la aplicación para producción. Los archivos se optimizan y se minifican.

### `npm run eject`

**⚠️ Operación irreversible**: Expone la configuración de webpack, Babel, etc. No es necesario para el uso normal.

## 🔧 Configuración

### Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto `frontend/` para configurar:

```env
REACT_APP_API_URL=http://localhost:3010
```

Si no se especifica, el frontend usará `http://localhost:3010` por defecto.

## 🎨 Componentes Principales

### RecruiterDashboard

Componente principal que muestra el dashboard del reclutador con el botón para añadir candidatos.

**Props**: Ninguna

**Estado**:

-   `showForm`: Controla si se muestra el formulario o el dashboard

### CandidateForm

Formulario completo para añadir nuevos candidatos.

**Props**:

-   `onSuccess?: () => void`: Callback opcional que se ejecuta cuando el candidato se añade exitosamente

**Características**:

-   Validación en tiempo real
-   Validación de archivos (PDF/DOCX, máximo 5MB)
-   Manejo de estados de carga
-   Mensajes de error y éxito

## 📡 Servicios

### CandidateService

Servicio para interactuar con la API del backend.

#### `createCandidate(formData: CandidateFormData): Promise<CandidateResponse>`

Crea un nuevo candidato en el sistema.

**Parámetros**:

-   `formData`: Objeto con los datos del formulario incluyendo el archivo CV

**Retorna**: Promise con la respuesta de la API

**Errores**: Lanza error si hay problemas de conexión o del servidor

#### `getCandidates(): Promise<CandidatesListResponse>`

Obtiene todos los candidatos (útil para testing).

## 🔍 Validaciones

### Campos Obligatorios

-   Nombre
-   Apellido
-   Correo electrónico

### Validaciones de Formato

-   **Email**: Debe tener formato válido (ejemplo@dominio.com)
-   **Teléfono**: Formato opcional, si se proporciona debe contener solo números, espacios, guiones, paréntesis y el símbolo +
-   **Archivo CV**:
    -   Solo PDF o DOCX
    -   Tamaño máximo: 5MB

### Validación en Tiempo Real

Las validaciones se ejecutan cuando el usuario sale del campo (onBlur) y al enviar el formulario.

## 🎯 Flujo de Uso

1. El usuario accede al dashboard
2. Hace clic en "Añadir Nuevo Candidato"
3. Completa el formulario con los datos del candidato
4. Opcionalmente, carga un CV en formato PDF o DOCX
5. El sistema valida los datos en tiempo real
6. Al enviar, se muestra un estado de carga
7. Se muestra un mensaje de éxito o error según el resultado
8. Si es exitoso, el formulario se resetea y se vuelve al dashboard

## 🐛 Solución de Problemas

### El frontend no se conecta al backend

-   Verifica que el backend esté corriendo en `http://localhost:3010`
-   Verifica la variable `REACT_APP_API_URL` en el archivo `.env`
-   Revisa la consola del navegador para errores de CORS

### Los archivos no se cargan

-   Verifica que el archivo sea PDF o DOCX
-   Verifica que el tamaño no exceda 5MB
-   Revisa la consola del navegador para mensajes de error

### Errores de compilación

-   Ejecuta `npm install` para reinstalar dependencias
-   Elimina `node_modules` y `package-lock.json` y vuelve a instalar
-   Verifica que estés usando Node.js v16 o superior

## 📚 Recursos Adicionales

-   [Documentación de React](https://reactjs.org/)
-   [Create React App](https://create-react-app.dev/)
-   [TypeScript](https://www.typescriptlang.org/)

## 📝 Notas

-   La aplicación está optimizada para navegadores modernos
-   El diseño es responsive y funciona en dispositivos móviles
-   Los mensajes de error son claros y específicos para ayudar al usuario

---

**Versión**: 1.0.0
