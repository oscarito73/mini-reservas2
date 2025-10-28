# 🚀 Guía de Despliegue - Prestigio Reservas

Esta guía te ayudará a subir tu proyecto a GitHub y desplegarlo en Vercel de manera sencilla.

## 📋 Requisitos

- Una cuenta de [GitHub](https://github.com)
- Una cuenta de [Vercel](https://vercel.com)
- El proyecto Prestigio Reservas en tu computadora

## 🔥 Paso 1: Subir a GitHub

### Opción A: Desde GitHub Desktop (Recomendado para principiantes)

1. **Descarga GitHub Desktop**: https://desktop.github.com/
2. **Instala y configura** GitHub Desktop con tu cuenta
3. **Crea un nuevo repositorio**:
   - Haz clic en "Create a New Repository on your hard drive"
   - Nombre: `prestigio-reservas`
   - Descripción: `Sistema profesional de reservas inspirado en Amelia Premium`
   - Ruta: Selecciona la carpeta donde tienes el proyecto
   - Marca "Add a README file"
   - Haz clic en "Create Repository"
4. **Sube el código**:
   - En GitHub Desktop, verás todos los archivos de tu proyecto
   - Escribe un mensaje de commit: "Initial commit - Prestigio Reservas"
   - Haz clic en "Commit to main"
   - Haz clic en "Publish Repository" para subirlo a GitHub

### Opción B: Desde línea de comandos

1. **Navega** a la carpeta de tu proyecto:
```bash
cd ruta/a/tu/proyecto/prestigio-reservas
```

2. **Inicializa Git**:
```bash
git init
```

3. **Agrega todos los archivos**:
```bash
git add .
```

4. **Haz el primer commit**:
```bash
git commit -m "Initial commit - Prestigio Reservas"
```

5. **Crea el repositorio en GitHub**:
   - Ve a https://github.com/new
   - Nombre: `prestigio-reservas`
   - Descripción: `Sistema profesional de reservas inspirado en Amelia Premium`
   - Haz clic en "Create repository"

6. **Conecta y sube**:
```bash
git branch -M main
git remote add origin https://github.com/TU-USUARIO/prestigio-reservas.git
git push -u origin main
```

## 🌐 Paso 2: Desplegar en Vercel

### Método 1: Desde la Web (Más fácil)

1. **Ve a Vercel**: https://vercel.com
2. **Inicia sesión** con tu cuenta de GitHub
3. **Importa el proyecto**:
   - Haz clic en "New Project"
   - Busca tu repositorio `prestigio-reservas`
   - Haz clic en "Import"
4. **Configura el proyecto**:
   - Framework Preset: **Next.js**
   - Root Directory: `./` (raíz)
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`
5. **Configura las Variables de Entorno**:
   - Ve a "Environment Variables"
   - Agrega todas las variables del archivo `.env.local`:
     ```
     NEXT_PUBLIC_FIREBASE_API_KEY=tu_valor
     NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu_valor
     NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu_valor
     NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu_valor
     NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=tu_valor
     NEXT_PUBLIC_FIREBASE_APP_ID=tu_valor
     NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=tu_valor
     NEXT_PUBLIC_RESEND_API_KEY=tu_valor (opcional)
     NEXT_PUBLIC_FROM_EMAIL=tu_valor (opcional)
     ```
6. **Despliega**:
   - Haz clic en "Deploy"
   - Espera a que termine el proceso
   - ¡Tu app estará disponible en una URL como: `https://prestigio-reservas.vercel.app`!

### Método 2: Desde la CLI de Vercel

1. **Instala Vercel CLI**:
```bash
npm install -g vercel
```

2. **Inicia sesión**:
```bash
vercel login
```

3. **Despliega**:
```bash
vercel
```

4. **Sigue las instrucciones**:
   - Selecciona tu proyecto de GitHub
   - Configura las variables de entorno cuando se solicite
   - Confirma el despliegue

## 🔧 Paso 3: Configuración Post-Despliegue

### Actualizar Variables de Entorno en Vercel

Si necesitas actualizar las variables de entorno:

1. **Ve a tu proyecto** en Vercel
2. **Haz clic en "Settings"**
3. **Ve a "Environment Variables"**
4. **Agrega o modifica** las variables necesarias
5. **Redeploya** haciendo clic en "Redeploy" en la pestaña "Deployments"

### Configurar Dominio Personalizado (Opcional)

1. **En Vercel**, ve a Settings → Domains
2. **Agrega tu dominio** (ej: `reservas.tudominio.com`)
3. **Configura los DNS** de tu dominio para apuntar a Vercel
4. **HTTPS se configura automáticamente**

### Configurar Firebase Hosting (Alternativa)

Si prefieres usar Firebase Hosting:

1. **Instala Firebase CLI**:
```bash
npm install -g firebase-tools
```

2. **Inicia sesión**:
```bash
firebase login
```

3. **Construye el proyecto**:
```bash
npm run build
```

4. **Inicializa Firebase Hosting**:
```bash
firebase init hosting
```

5. **Selecciona tu proyecto** de Firebase
6. **Configura**:
   - Public directory: `out` (si está configurado como export estático)
   - Configure as Single Page Application: `Yes`
   - Overwrite index.html: `No`

7. **Despliega**:
```bash
firebase deploy
```

## 🛠️ Actualizaciones Futuras

### Actualizar el código

1. **Haz cambios** en tu código local
2. **Sube a GitHub**:
```bash
git add .
git commit -m "Descripción de los cambios"
git push origin main
```

3. **Vercel detectará automáticamente** los cambios y redesplegará

### Variables de entorno en producción

- **NUNCA** incluyas variables de entorno en Git
- **Usa siempre** las variables de entorno de Vercel/Firebase
- **Protege** tu API keys y credenciales

## 🔍 Verificación del Despliegue

### Lista de verificación:

- [ ] ✅ El repositorio está en GitHub
- [ ] ✅ Vercel puede acceder al repositorio
- [ ] ✅ Las variables de entorno están configuradas
- [ ] ✅ El despliegue fue exitoso
- [ ] ✅ La página de inicio carga correctamente
- [ ] ✅ El registro de usuarios funciona
- [ ] ✅ El dashboard es accesible
- [ ] ✅ Los mapas de Google Maps se muestran (si configuraste la API)
- [ ] ✅ Los emails se envían (si configuraste Resend)

### URLs importantes:

- **Repositorio GitHub**: `https://github.com/TU-USUARIO/prestigio-reservas`
- **App en producción**: `https://tu-proyecto.vercel.app` o tu dominio personalizado
- **Panel Vercel**: `https://vercel.com/dashboard/project/tu-proyecto`

## 🆘 Solución de Problemas

### Error de compilación en Vercel:

1. **Revisa los logs** en Vercel Dashboard
2. **Verifica** que todas las dependencias estén en `package.json`
3. **Asegúrate** de que el comando `npm run build` funciona localmente

### Variables de entorno no funcionan:

1. **Verifica** que las variables estén en Vercel Dashboard
2. **Reinicia** el despliegue después de agregar variables
3. **Asegúrate** de que no haya espacios o caracteres especiales

### Error de Firebase:

1. **Verifica** que la configuración de Firebase sea correcta
2. **Asegúrate** de que Authentication esté habilitado
3. **Revisa** las reglas de Firestore

### Error de Google Maps:

1. **Verifica** que la API key esté configurada
2. **Asegúrate** de que las APIs estén habilitadas en Google Cloud Console
3. **Revisa** las restricciones de la API key

## 📞 Soporte

Si encuentras problemas:

1. **Documentación de Vercel**: https://vercel.com/docs
2. **Documentación de Firebase**: https://firebase.google.com/docs
3. **Documentación de Next.js**: https://nextjs.org/docs

¡Tu aplicación Prestigio Reservas estará lista y funcionando en producción! 🎉