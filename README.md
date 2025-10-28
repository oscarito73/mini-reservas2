# Prestigio Reservas - Sistema Profesional de Reservas

**Versión:** 1.0.0  
**Desarrollado por:** Prestigio en Línea  
**Tecnología:** Next.js 14 + TypeScript + TailwindCSS + Firebase

## 📋 Descripción

Prestigio Reservas es un sistema completo de gestión de reservas inspirado en Amelia Premium de WordPress. Permite a los negocios gestionar citas, servicios, empleados y horarios, mientras los clientes pueden realizar reservas a través de un formulario elegante y profesional.

## ✨ Características Principales

### 🏢 **Gestión Multi-Negocio**
- Sistema multi-tenant que permite múltiples negocios
- Configuración personalizada por negocio
- Separación completa de datos por usuario

### 🎨 **Panel Administrativo Completo**
- **Dashboard:** Vista general con estadísticas en tiempo real
- **Sucursales:** Gestión de ubicaciones con integración Google Maps
- **Categorías:** Organización de servicios por categorías
- **Servicios:** Administración completa de servicios ofrecidos
- **Empleados:** Gestión de personal con horarios individuales
- **Reservas:** Control total de citas con diferentes estados
- **Configuración:** Personalización visual y de negocio

### 📱 **Formulario de Reservas Embebible**
- Diseño responsive y moderno
- Proceso paso a paso intuitivo
- Selección de sucursal, servicio, empleado, fecha y hora
- Validación en tiempo real
- Código HTML embebible para terceros

### 🎨 **Personalización Visual**
- Colores primarios y secundarios personalizables
- Logo personalizado por negocio
- Vista previa en tiempo real
- Temas predefinidos

### 📧 **Notificaciones**
- Envío de confirmaciones por email
- Estados de reserva: pendiente, confirmada, completada, cancelada
- Panel de gestión de reservas

### 🔧 **Funcionalidades Técnicas**
- Autenticación segura con Firebase Auth
- Base de datos Firebase Firestore
- Código embebible con iframe
- Exportación de datos en CSV
- Sistema de backup completo

## 🛠️ Tecnologías Utilizadas

### **Frontend**
- **Next.js 14** - Framework React con App Router
- **TypeScript** - Tipado estático
- **TailwindCSS** - Framework CSS utility-first
- **Framer Motion** - Animaciones y transiciones
- **React Hook Form** - Gestión de formularios
- **Zod** - Validación de esquemas
- **Lucide React** - Iconografía moderna

### **Backend & Base de Datos**
- **Firebase Auth** - Autenticación de usuarios
- **Firebase Firestore** - Base de datos NoSQL
- **Firebase Storage** - Almacenamiento de archivos (logo)

### **Integraciones**
- **Google Maps API** - Ubicaciones de sucursales
- **Nodemailer** - Envío de emails (SMTP)
- **React Calendar** - Selector de fechas
- **Date-fns** - Manipulación de fechas

## 📁 Estructura del Proyecto

```
prestigio-reservas/
├── app/                          # App Router de Next.js
│   ├── layout.tsx               # Layout principal
│   ├── page.tsx                 # Landing page
│   ├── dashboard/               # Panel administrativo
│   │   └── page.tsx             # Página principal del dashboard
│   └── embed/                   # Formulario embebible
│       └── [userId]/page.tsx    # Página dinámica por usuario
├── components/                   # Componentes React
│   ├── AuthModal.tsx            # Modal de autenticación
│   ├── Navigation.tsx           # Navegación principal
│   ├── ReservationFormComponent.tsx # Formulario de reservas
│   └── dashboard/               # Componentes del dashboard
│       ├── DashboardOverview.tsx
│       ├── BranchesManager.tsx
│       ├── CategoriesManager.tsx
│       ├── ServicesManager.tsx
│       ├── EmployeesManager.tsx
│       ├── ReservationsManager.tsx
│       ├── EmbeddedCodeGenerator.tsx
│       └── SettingsPanel.tsx
├── contexts/                    # Contextos de React
│   └── AuthContext.tsx          # Contexto de autenticación
├── lib/                         # Utilidades y configuración
│   ├── firebase.ts              # Configuración Firebase
│   ├── auth.ts                  # Funciones de autenticación
│   └── database.ts              # Funciones de base de datos
├── types/                       # Definiciones TypeScript
│   └── index.ts                 # Tipos de la aplicación
├── styles/                      # Estilos globales
│   └── globals.css              # CSS global y utilidades
└── public/                      # Archivos estáticos
```

## 🚀 Instalación y Configuración

### **1. Requisitos Previos**
- Node.js 18+ 
- npm o yarn
- Cuenta de Firebase
- Google Maps API Key (opcional)

### **2. Configuración de Firebase**

1. **Crear proyecto en Firebase:**
   - Ve a [Firebase Console](https://console.firebase.google.com)
   - Crea un nuevo proyecto
   - Habilita Authentication y Firestore

2. **Configurar Authentication:**
   - Ve a Authentication > Sign-in method
   - Habilita "Email/Password"

3. **Configurar Firestore:**
   - Ve a Firestore Database
   - Crea la base de datos en modo producción
   - Configura reglas de seguridad:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    match /branches/{branchId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    
    match /categories/{categoryId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    
    match /services/{serviceId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    
    match /employees/{employeeId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    
    match /reservations/{reservationId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    
    match /businessHours/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### **3. Variables de Entorno**

Crea un archivo `.env.local` basado en `.env.example`:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Google Maps API (Optional)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key

# JWT Secret
JWT_SECRET=your_jwt_secret_here

# Email Configuration (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# Application Settings
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=Prestigio Reservas
```

### **4. Instalación de Dependencias**

```bash
npm install
# o
yarn install
```

### **5. Ejecutar en Desarrollo**

```bash
npm run dev
# o
yarn dev
```

La aplicación estará disponible en `http://localhost:3000`

## 🌐 Despliegue

### **Vercel (Recomendado)**

1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno
3. Despliega automáticamente

### **Netlify**

1. Conecta tu repositorio
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Configura variables de entorno

### **Hostinger/Hosting Tradicional**

1. Build: `npm run build`
2. Los archivos están en `.next/`
3. Configura servidor para servir archivos estáticos

## 📊 Estructura de Base de Datos

### **Collections (Colecciones)**

#### **users**
```typescript
{
  id: string
  businessName: string
  email: string
  logoUrl?: string
  primaryColor: string
  secondaryColor: string
  createdAt: Date
  updatedAt: Date
}
```

#### **branches**
```typescript
{
  id: string
  name: string
  address: string
  latitude: number
  longitude: number
  userId: string
  createdAt: Date
  updatedAt: Date
}
```

#### **categories**
```typescript
{
  id: string
  name: string
  userId: string
  createdAt: Date
  updatedAt: Date
}
```

#### **services**
```typescript
{
  id: string
  name: string
  imageUrl?: string
  price: number
  duration: number // minutes
  categoryId: string
  userId: string
  description?: string
  createdAt: Date
  updatedAt: Date
}
```

#### **employees**
```typescript
{
  id: string
  name: string
  imageUrl?: string
  specialty: string
  branchId: string
  userId: string
  schedule: EmployeeSchedule[]
  createdAt: Date
  updatedAt: Date
}
```

#### **reservations**
```typescript
{
  id: string
  customerName: string
  customerEmail: string
  customerPhone: string
  serviceId: string
  employeeId: string
  branchId: string
  userId: string
  date: Date
  time: string
  totalPrice: number
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
  notes?: string
  createdAt: Date
  updatedAt: Date
}
```

## 🔧 API Endpoints

### **Autenticación**
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrarse
- `POST /api/auth/logout` - Cerrar sesión
- `POST /api/auth/reset-password` - Recuperar contraseña

### **Gestión de Datos**
- `GET /api/branches` - Obtener sucursales
- `POST /api/branches` - Crear sucursal
- `PUT /api/branches/:id` - Actualizar sucursal
- `DELETE /api/branches/:id` - Eliminar sucursal

*Patrones similares para: categories, services, employees, reservations*

### **Formulario Embebible**
- `GET /api/embed/:userId` - Obtener configuración del negocio
- `POST /api/embed/:userId/reservations` - Crear nueva reserva

## 🎨 Personalización

### **Colores**
El sistema permite personalizar colores primarios y secundarios que se aplican automáticamente al:
- Formulario de reservas
- Código embebible
- Dashboard administrativo

### **Logo**
Cada negocio puede subir su propio logo que se muestra en:
- Dashboard
- Formulario de reservas
- Emails de confirmación

### **Horarios de Negocio**
Configuración flexible de horarios por día de la semana con:
- Horarios de apertura/cierre
- Días no laborables
- Horarios de descanso

## 📧 Integración de Email

### **Configuración SMTP**
El sistema puede enviar emails usando:
- Gmail (recomendado)
- SendGrid
- Mailgun
- Servicios SMTP personalizados

### **Tipos de Emails**
- Confirmación de reserva
- Notificaciones de cambios de estado
- Recordatorios (opcional)
- Emails administrativos

## 🔒 Seguridad

### **Autenticación**
- Firebase Auth con email/password
- Tokens JWT para sesiones
- Protección CSRF en formularios

### **Autorización**
- Reglas de Firestore para separar datos por usuario
- Validación en frontend y backend
- Sanitización de datos de entrada

### **Protección de Datos**
- Cifrado en tránsito (HTTPS)
- Datos sensibles en variables de entorno
- Backup automático de Firebase

## 📱 Responsive Design

### **Breakpoints**
- **Mobile:** 320px - 767px
- **Tablet:** 768px - 1023px
- **Desktop:** 1024px+

### **Características Mobile**
- Navegación hamburger
- Formularios optimizados para touch
- Scroll horizontal en tablas
- Botones con tamaño mínimo 44px

## 🧪 Testing

### **Unit Tests**
```bash
npm run test
```

### **E2E Tests**
```bash
npm run test:e2e
```

### **Linting**
```bash
npm run lint
```

## 📈 Performance

### **Optimizaciones Incluidas**
- Code splitting automático de Next.js
- Lazy loading de componentes
- Optimización de imágenes
- Caching de datos con SWR
- Bundle analysis con webpack-bundle-analyzer

### **Métricas**
- First Contentful Paint < 1.5s
- Time to Interactive < 3s
- Lighthouse Score > 90

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 🆘 Soporte

### **Documentación**
- [Guía de Inicio Rápido](./docs/quick-start.md)
- [Configuración Avanzada](./docs/advanced-setup.md)
- [Troubleshooting](./docs/troubleshooting.md)

### **Contacto**
- **Email:** soporte@prestigio.com
- **WhatsApp:** +1 (555) 123-4567
- **Sitio Web:** https://prestigio.com

---

**Desarrollado con ❤️ por Prestigio en Línea**  
*Más de 15 años brindando soluciones digitales de alta calidad*