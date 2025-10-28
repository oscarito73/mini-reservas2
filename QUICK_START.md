# Prestigio Reservas - Guía de Instalación Rápida

## 🚀 Instalación en 5 Minutos

### Paso 1: Preparar el Entorno
```bash
# Clonar o descargar el proyecto
cd prestigio-reservas

# Instalar dependencias
npm install

# O si prefieres yarn
yarn install
```

### Paso 2: Configurar Firebase

1. **Crear cuenta en Firebase:**
   - Ve a https://console.firebase.google.com
   - Crea un nuevo proyecto
   - Anota el Project ID

2. **Habilitar Authentication:**
   - Ve a Authentication > Sign-in method
   - Habilita "Email/Password"

3. **Configurar Firestore:**
   - Ve a Firestore Database
   - Crea la base de datos en modo producción
   - Usa las reglas de seguridad del README.md

4. **Obtener configuración:**
   - Ve a Project Settings > General > Your apps
   - Click "Add app" > Web
   - Copia la configuración

### Paso 3: Variables de Entorno

Crea `.env.local`:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=tu_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Paso 4: Ejecutar
```bash
npm run dev
```

¡Listo! Tu aplicación estará en http://localhost:3000

## 🌐 Desplegar en Vercel

### Opción 1: Deploy Automático
1. Fork este repositorio a GitHub
2. Ve a https://vercel.com
3. Conecta tu cuenta de GitHub
4. Importa el repositorio
5. Configura las variables de entorno
6. ¡Deploy!

### Opción 2: Deploy Manual
```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Seguir las instrucciones en pantalla
```

## ⚙️ Configuración Avanzada

### Google Maps (Opcional)
```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=tu_google_maps_api_key
```

### Email SMTP (Para notificaciones)
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu_email@gmail.com
SMTP_PASS=tu_app_password
```

## 🎯 Primeros Pasos

1. **Crear tu primera cuenta:**
   - Ve a la página principal
   - Click "Registrarse"
   - Completa los datos

2. **Configurar tu negocio:**
   - Ve al Dashboard
   - Completa información en "Configuración"
   - Personaliza colores y logo

3. **Agregar datos:**
   - Crear sucursales
   - Crear categorías
   - Crear servicios
   - Agregar empleados

4. **Probar formulario:**
   - Ve a "Código Embebible"
   - Copia el código
   - Prueba en tu sitio web

## 🔧 Solución de Problemas

### Error: "Firebase not initialized"
- Verifica que las variables de entorno estén correctas
- Reinicia el servidor de desarrollo

### Error: "Permission denied"
- Verifica las reglas de Firestore
- Asegúrate de estar autenticado

### Error: "Module not found"
- Ejecuta `npm install` nuevamente
- Verifica que no hay archivos corruptos

## 📞 Soporte

- **Email:** soporte@prestigio.com
- **Documentación completa:** README.md
- **Issues:** GitHub Issues

---

¡Disfruta usando Prestigio Reservas! 🎉