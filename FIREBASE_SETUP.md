# Configuración de Firebase - Prestigio Reservas

Esta guía te ayudará a configurar Firebase para tu aplicación Prestigio Reservas paso a paso.

## 📋 Requisitos Previos

- Una cuenta de Google
- Acceso a Google Cloud Console
- Una cuenta de Google Pay o tarjeta de crédito (para activar billing, aunque el plan gratuito es suficiente para empezar)

## 🚀 Pasos de Configuración

### 1. Crear Proyecto en Firebase Console

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Haz clic en "Agregar proyecto" o "Create a project"
3. Ingresa el nombre del proyecto: `prestigio-reservas`
4. Configura Google Analytics (opcional, recomendado para análisis)
5. Haz clic en "Crear proyecto"

### 2. Registrar tu Aplicación Web

1. En el Dashboard de tu proyecto, haz clic en el ícono `</>` (Web)
2. Registra tu aplicación con el nombre: `Prestigio Reservas Web App`
3. **IMPORTANTE**: Marca la opción "Set up Firebase Hosting"
4. Haz clic en "Registrar aplicación"

### 3. Copiar Configuración de Firebase

Después de registrar la app, obtendrás algo como esto:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXX",
  authDomain: "prestigio-reservas.firebaseapp.com",
  projectId: "prestigio-reservas-xxxxx",
  storageBucket: "prestigio-reservas.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
}
```

**Copia estos valores**, los necesitarás para el archivo `.env.local`.

### 4. Configurar Authentication

1. En el menú lateral, ve a **Authentication**
2. Haz clic en "Comenzar"
3. Ve a la pestaña **Usuarios**
4. Ve a la pestaña **Configuración** y copia el **URL de redireccionamiento**

#### Configurar Email/Password Authentication:

1. Ve a la pestaña **Métodos de inicio de sesión**
2. Haz clic en "Correo electrónico/Contraseña"
3. Activa la primera opción (Correo electrónico/Contraseña)
4. Haz clic en "Guardar"

### 5. Configurar Firestore Database

1. En el menú lateral, ve a **Firestore Database**
2. Haz clic en "Comenzar"
3. Selecciona la ubicación de tu servidor (recomendado: `us-central`)
4. Haz clic en "Finalizar"
5. Ve a la pestaña **Reglas**
6. Reemplaza el contenido con estas reglas de seguridad:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         request.resource.data.userId == request.auth.uid);
    }
    
    // Allow public read access for users (for login)
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Allow public read access for embedded forms
    match /branches/{branchId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    
    match /categories/{categoryId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    
    match /services/{serviceId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    
    match /employees/{employeeId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    
    match /reservations/{reservationId} {
      allow read: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         resource.data.customerEmail == request.auth.token.email);
      allow write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
  }
}
```

7. Haz clic en "Publicar"

### 6. Configurar Hosting (Opcional pero Recomendado)

1. En el menú lateral, ve a **Hosting**
2. Haz clic en "Comenzar"
3. Responde las preguntas:
   - ¿Qué quiere hacer con las herramientas de Firebase? → "Use this project for Firebase Hosting"
   - ¿Qué quiere hacer con las herramientas de Firebase? → "Deploy to Firebase Hosting from your terminal"

### 7. Configurar Google Maps API

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Selecciona tu proyecto de Firebase
3. Ve a **APIs y servicios** → **Biblioteca**
4. Busca "Maps JavaScript API" y haz clic en "Habilitar"
5. Busca "Places API" y habilítala también
6. Ve a **APIs y servicios** → **Credenciales**
7. Haz clic en "Crear credenciales" → "Clave de API"
8. Copia la API key generada
9. Haz clic en "Restringir clave" para mayor seguridad
10. En las restricciones, selecciona:
    - Restricciones de aplicación: "Referentes HTTP"
    - Restricciones de sitios web: Tu dominio
    - Restricciones de API: Selecciona "Maps JavaScript API" y "Places API"

### 8. Configurar Resend para Emails (Opcional)

1. Ve a [Resend](https://resend.com/)
2. Crea una cuenta gratuita
3. Ve a **API Keys** en el dashboard
4. Crea una nueva API key
5. Copia la API key
6. Ve a **Domains** y agrega tu dominio (o usa un subdominio como `mail.tudominio.com`)

## 🔧 Configurar Variables de Entorno

Crea un archivo `.env.local` en la raíz de tu proyecto:

```bash
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=tu_api_key_aqui
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu_proyecto_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=tu_app_id

# Google Maps API
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=tu_google_maps_api_key

# Email Service (Resend)
NEXT_PUBLIC_RESEND_API_KEY=tu_resend_api_key
NEXT_PUBLIC_FROM_EMAIL=noreply@tudominio.com
```

### Reemplazar con valores reales:

- `NEXT_PUBLIC_FIREBASE_API_KEY`: La apiKey del paso 3
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`: El authDomain del paso 3
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`: El projectId del paso 3
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`: El storageBucket del paso 3
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`: El messagingSenderId del paso 3
- `NEXT_PUBLIC_FIREBASE_APP_ID`: El appId del paso 3
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`: La API key del paso 7
- `NEXT_PUBLIC_RESEND_API_KEY`: La API key de Resend (opcional, del paso 8)
- `NEXT_PUBLIC_FROM_EMAIL`: Tu email para enviar notificaciones (opcional)

## 🧪 Probar la Configuración

1. Instala las dependencias:
```bash
npm install
```

2. Inicia el servidor de desarrollo:
```bash
npm run dev
```

3. Ve a `http://localhost:3000`
4. Intenta registrarte con un email y contraseña
5. Verifica que se pueda crear una cuenta y acceder al dashboard

## 🚀 Despliegue

### En Vercel:

1. Sube tu código a GitHub
2. Conecta tu repositorio a Vercel
3. Agrega las variables de entorno en la configuración de Vercel
4. Despliega

### En Firebase Hosting:

1. Instala Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Inicia sesión:
```bash
firebase login
```

3. Inicializa tu proyecto:
```bash
firebase init hosting
```

4. Selecciona tu proyecto de Firebase
5. Usa `build` como directorio público
6. Configura como SPA: "Yes"
7. Construye el proyecto:
```bash
npm run build
```

8. Despliega:
```bash
firebase deploy
```

## 🛠️ Solución de Problemas

### Error de Autenticación:
- Verifica que las reglas de Firestore sean correctas
- Asegúrate de que Authentication esté habilitado
- Revisa que la configuración de Firebase sea correcta

### Error de Google Maps:
- Verifica que la API key esté configurada
- Asegúrate de que las APIs estén habilitadas
- Revisa las restricciones de la API key

### Error de Emails:
- Verifica que la API key de Resend sea correcta
- Asegúrate de que el dominio esté verificado en Resend
- Revisa los logs de Resend para errores

## 📞 Soporte

Si encuentras problemas durante la configuración:

1. Revisa la [Documentación de Firebase](https://firebase.google.com/docs)
2. Consulta la [Documentación de Google Maps](https://developers.google.com/maps/documentation)
3. Revisa la [Documentación de Resend](https://resend.com/docs)

¡Tu aplicación Prestigio Reservas estará lista para usar! 🎉