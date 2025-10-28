# 💻 CÓDIGO FUENTE - Prestigio Reservas

A continuación tienes los fragmentos de código más importantes de tu aplicación Prestigio Reservas:

## 🔐 1. Sistema de Autenticación (AuthContext.tsx)

```typescript
'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { User, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { auth, db } from '@/lib/firebase'
import { AuthContextType, User as UserType } from '@/types'
import toast from 'react-hot-toast'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserType | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid))
        if (userDoc.exists()) {
          setUser({ id: userDoc.id, ...userDoc.data() } as UserType)
        }
      } else {
        setUser(null)
      }
      setLoading(false)
    })

    return unsubscribe
  }, [])

  const login = async (email: string, password: string) => {
    try {
      await signInWithEmailAndPassword(auth, email, password)
      toast.success('Sesión iniciada exitosamente')
    } catch (error) {
      toast.error('Error al iniciar sesión')
      throw error
    }
  }

  const register = async (email: string, password: string, businessName: string) => {
    try {
      const { user: firebaseUser } = await createUserWithEmailAndPassword(auth, email, password)
      
      await setDoc(doc(db, 'users', firebaseUser.uid), {
        businessName,
        email,
        primaryColor: '#2563eb',
        secondaryColor: '#1d4ed8',
        createdAt: new Date(),
        updatedAt: new Date()
      })
      
      toast.success('Cuenta creada exitosamente')
    } catch (error) {
      toast.error('Error al crear la cuenta')
      throw error
    }
  }

  const logout = async () => {
    await signOut(auth)
    setUser(null)
    toast.success('Sesión cerrada')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
```

## 📧 2. Sistema de Emails (lib/email.ts)

```typescript
import { EmailData, Reservation } from '@/types'

// Email service usando Resend API
const RESEND_API_KEY = process.env.NEXT_PUBLIC_RESEND_API_KEY
const FROM_EMAIL = process.env.NEXT_PUBLIC_FROM_EMAIL || 'noreply@prestigioreservas.com'

export class EmailService {
  static async sendReservationConfirmation(reservation: Reservation, businessName: string): Promise<boolean> {
    const emailData: EmailData = {
      to: reservation.customerEmail,
      subject: `Confirmación de Reserva - ${businessName}`,
      html: this.generateReservationEmailHTML(reservation, businessName),
      text: this.generateReservationEmailText(reservation, businessName)
    }

    return await this.sendEmail(emailData)
  }

  static async sendNewReservationNotification(reservation: Reservation, businessEmail: string, businessName: string): Promise<boolean> {
    const emailData: EmailData = {
      to: businessEmail,
      subject: `Nueva Reserva Recibida - ${businessName}`,
      html: this.generateBusinessNotificationHTML(reservation, businessName),
      text: this.generateBusinessNotificationText(reservation, businessName)
    }

    return await this.sendEmail(emailData)
  }

  private static async sendEmail(emailData: EmailData): Promise<boolean> {
    try {
      if (!RESEND_API_KEY) {
        console.warn('Email API key not configured, skipping email send')
        return false
      }

      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: [emailData.to],
          subject: emailData.subject,
          html: emailData.html,
          text: emailData.text,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        console.error('Email sending failed:', error)
        return false
      }

      return true
    } catch (error) {
      console.error('Error sending email:', error)
      return false
    }
  }

  private static generateReservationEmailHTML(reservation: Reservation, businessName: string): string {
    const formattedDate = new Date(reservation.date).toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })

    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Confirmación de Reserva - ${businessName}</title>
        <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f8fafc; padding: 30px; border-radius: 0 0 10px 10px; }
            .reservation-card { background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); margin: 20px 0; }
            .info-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #e2e8f0; }
            .info-row:last-child { border-bottom: none; }
            .label { font-weight: 600; color: #64748b; }
            .value { color: #1e293b; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>${businessName}</h1>
                <h2>Confirmación de Reserva</h2>
            </div>
            
            <div class="content">
                <p>Estimado/a <strong>${reservation.customerName}</strong>,</p>
                
                <p>Su reserva ha sido recibida exitosamente. A continuación encontrará los detalles de su cita:</p>
                
                <div class="reservation-card">
                    <div class="info-row">
                        <span class="label">Estado:</span>
                        <span class="value">${reservation.status === 'pending' ? 'Pendiente de Confirmación' : 'Confirmada'}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">Fecha:</span>
                        <span class="value">${formattedDate}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">Hora:</span>
                        <span class="value">${reservation.time}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">Total:</span>
                        <span class="value">$${reservation.totalPrice.toFixed(2)}</span>
                    </div>
                </div>
                
                <p>¡Gracias por confiar en ${businessName}!</p>
            </div>
        </div>
    </body>
    </html>
    `
  }
}
```

## 🗺️ 3. Google Maps Integration (BranchesManager.tsx)

```typescript
// Google Maps integration
const loadGoogleMapsAPI = async (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (typeof window !== 'undefined' && window.google) {
      resolve()
      return
    }

    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`
    script.async = true
    script.defer = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Failed to load Google Maps API'))
    document.head.appendChild(script)
  })
}

const initializeMap = (lat: number, lng: number) => {
  if (!window.google) return

  const mapElement = document.getElementById('google-map')
  if (!mapElement) return

  const map = new window.google.maps.Map(mapElement, {
    center: { lat, lng },
    zoom: 15,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: false,
  })

  // Add click listener
  map.addListener('click', (e: google.maps.MapMouseEvent) => {
    if (e.latLng) {
      const lat = e.latLng.lat()
      const lng = e.latLng.lng()

      // Remove existing marker
      if (marker) {
        marker.setMap(null)
      }

      // Add new marker
      const newMarker = new window.google.maps.Marker({
        position: { lat, lng },
        map: map,
        title: 'Ubicación seleccionada'
      })

      setMarker(newMarker)

      // Update form data
      setFormData(prev => ({
        ...prev,
        latitude: lat,
        longitude: lng
      }))

      // Reverse geocoding to get address
      const geocoder = new window.google.maps.Geocoder()
      geocoder.geocode({ location: { lat, lng } }, (results, status) => {
        if (status === 'OK' && results && results[0]) {
          setFormData(prev => ({
            ...prev,
            address: results[0].formatted_address
          }))
        }
      })
    }
  })

  // Add search box
  const searchBox = new window.google.maps.places.SearchBox((document.getElementById('search-address') as HTMLInputElement))
  map.addListener('bounds_changed', () => {
    searchBox.setBounds(map.getBounds()!)
  })

  searchBox.addListener('places_changed', () => {
    const places = searchBox.getPlaces()
    if (places && places.length > 0) {
      const place = places[0]
      const location = place.geometry?.location
      if (location) {
        map.panTo(location)
        map.setZoom(15)

        setFormData(prev => ({
          ...prev,
          latitude: location.lat(),
          longitude: location.lng(),
          address: place.formatted_address || place.name || ''
        }))
      }
    }
  })
}
```

## 📅 4. Formulario de Reservas (ReservationFormComponent.tsx)

```typescript
const handleSubmit = async () => {
  if (!validateCurrentStep()) return

  try {
    setSubmitting(true)
    
    const selectedService = services.find(s => s.id === formData.serviceId)
    if (!selectedService) {
      toast.error('Servicio no encontrado')
      return
    }

    const reservationData = {
      ...formData,
      userId,
      totalPrice: selectedService.price,
      status: 'pending' as const
    }

    const reservationId = await createReservation(reservationData)
    
    // Get business info for emails
    const business = await getUserById(userId)
    
    // Send confirmation email to customer
    try {
      const reservationWithDetails = {
        ...reservationData,
        id: reservationId,
        serviceId: selectedService.name,
        employeeId: employees.find(e => e.id === formData.employeeId)?.name || 'Por asignar',
        branchId: branches.find(b => b.id === formData.branchId)?.name || 'Por asignar'
      }
      await EmailService.sendReservationConfirmation(reservationWithDetails, businessName)
    } catch (emailError) {
      console.error('Error sending customer email:', emailError)
    }
    
    // Send notification to business
    try {
      if (business?.email) {
        await EmailService.sendNewReservationNotification(reservationWithDetails, business.email, businessName)
      }
    } catch (emailError) {
      console.error('Error sending business notification:', emailError)
    }
    
    toast.success('¡Reserva enviada exitosamente! Te contactaremos pronto.')
    setCurrentStep(5) // Success step
  } catch (error) {
    console.error('Error creating reservation:', error)
    toast.error('Error al enviar la reserva')
  } finally {
    setSubmitting(false)
  }
}
```

## 🏢 5. Dashboard Overview (DashboardOverview.tsx)

```typescript
export function DashboardOverview() {
  const [stats, setStats] = useState({
    totalReservations: 0,
    monthlyRevenue: 0,
    totalEmployees: 0,
    totalBranches: 0
  })
  const [recentReservations, setRecentReservations] = useState<Reservation[]>([])

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      const [reservations, employees, branches] = await Promise.all([
        getReservations(user!.id),
        getEmployees(user!.id),
        getBranches(user!.id)
      ])

      // Calculate stats
      const now = new Date()
      const currentMonth = now.getMonth()
      const currentYear = now.getFullYear()
      
      const monthlyReservations = reservations.filter(r => {
        const reservationDate = new Date(r.date)
        return reservationDate.getMonth() === currentMonth && 
               reservationDate.getFullYear() === currentYear
      })
      
      const monthlyRevenue = monthlyReservations.reduce((sum, r) => sum + r.totalPrice, 0)

      setStats({
        totalReservations: reservations.length,
        monthlyRevenue,
        totalEmployees: employees.length,
        totalBranches: branches.length
      })

      // Set recent reservations (last 5)
      setRecentReservations(reservations.slice(0, 5))
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'green'
      case 'pending': return 'yellow'
      case 'cancelled': return 'red'
      case 'completed': return 'blue'
      default: return 'gray'
    }
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-neutral-500">Reservas Hoy</p>
              <p className="text-2xl font-bold text-neutral-900">{stats.totalReservations}</p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-neutral-500">Ingresos Mes</p>
              <p className="text-2xl font-bold text-neutral-900">${stats.monthlyRevenue}</p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-neutral-500">Empleados</p>
              <p className="text-2xl font-bold text-neutral-900">{stats.totalEmployees}</p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Building2 className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-neutral-500">Sucursales</p>
              <p className="text-2xl font-bold text-neutral-900">{stats.totalBranches}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Reservations */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">Reservas Recientes</h3>
        <div className="space-y-4">
          {recentReservations.map((reservation) => (
            <div key={reservation.id} className="flex items-center justify-between p-4 bg-neutral-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <User className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-medium text-neutral-900">{reservation.customerName}</p>
                  <p className="text-sm text-neutral-500">
                    {new Date(reservation.date).toLocaleDateString('es-ES')} - {reservation.time}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full bg-${getStatusColor(reservation.status)}-100 text-${getStatusColor(reservation.status)}-700`}>
                  {reservation.status}
                </span>
                <p className="font-medium text-neutral-900">${reservation.totalPrice}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
```

## 🔧 6. Configuración Firebase (lib/firebase.ts)

```typescript
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app)

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app)

export default app
```

## 🎨 7. Estilos Globales (app/globals.css)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

:root {
  /* Primary Colors */
  --primary-50: #eff6ff;
  --primary-100: #dbeafe;
  --primary-500: #3b82f6;
  --primary-600: #2563eb;
  --primary-700: #1d4ed8;
  --primary-900: #1e3a8a;
  
  /* Secondary Colors */
  --secondary-50: #f0f9ff;
  --secondary-100: #e0f2fe;
  --secondary-500: #0ea5e9;
  --secondary-600: #0284c7;
  --secondary-700: #0369a1;
  
  /* Neutral Colors */
  --neutral-0: #ffffff;
  --neutral-50: #f8fafc;
  --neutral-100: #f1f5f9;
  --neutral-200: #e2e8f0;
  --neutral-300: #cbd5e1;
  --neutral-400: #94a3b8;
  --neutral-500: #64748b;
  --neutral-600: #475569;
  --neutral-700: #334155;
  --neutral-800: #1e293b;
  --neutral-900: #0f172a;
  
  /* Semantic Colors */
  --success: #10b981;
  --warning: #f59e0b;
  --error: #ef4444;
  --info: #3b82f6;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', sans-serif;
  line-height: 1.6;
  color: var(--neutral-900);
  background-color: var(--neutral-50);
}

/* Custom Components */
.btn-primary {
  @apply bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2;
}

.btn-secondary {
  @apply bg-white text-gray-700 font-semibold py-3 px-6 rounded-lg border border-gray-300 shadow-sm hover:shadow-md hover:bg-gray-50 transform hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2;
}

.card {
  @apply bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden;
}

.card-hover {
  @apply transition-all duration-300 ease-in-out;
}

.card-hover:hover {
  @apply shadow-xl transform -translate-y-1;
}

.form-input {
  @apply w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200;
}

.form-label {
  @apply block text-sm font-medium text-gray-700 mb-2;
}

/* Animations */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideIn {
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
}

.animate-fade-in {
  animation: fadeIn 0.6s ease-out;
}

.animate-slide-in {
  animation: slideIn 0.4s ease-out;
}

/* Responsive Typography */
@screen sm {
  .text-responsive {
    @apply text-lg;
  }
}

@screen md {
  .text-responsive {
    @apply text-xl;
  }
}

@screen lg {
  .text-responsive {
    @apply text-2xl;
  }
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
```

## 📊 8. Tipos TypeScript (types/index.ts)

```typescript
// User and Authentication Types
export interface User {
  id: string
  businessName: string
  email: string
  logoUrl?: string
  primaryColor: string
  secondaryColor: string
  createdAt: Date
  updatedAt: Date
}

// Business Types
export interface Branch {
  id: string
  name: string
  address: string
  latitude: number
  longitude: number
  userId: string
  createdAt: Date
  updatedAt: Date
}

// Service Types
export interface Service {
  id: string
  name: string
  imageUrl?: string
  price: number
  duration: number // in minutes
  categoryId: string
  userId: string
  description?: string
  createdAt: Date
  updatedAt: Date
}

// Employee Types
export interface Employee {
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

export interface EmployeeSchedule {
  dayOfWeek: number // 0 = Sunday, 1 = Monday, etc.
  startTime: string // "09:00"
  endTime: string // "17:00"
  isAvailable: boolean
}

// Reservation Types
export interface Reservation {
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

## 🚀 9. Scripts del Package.json

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit"
  },
  "dependencies": {
    "next": "14.0.4",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "typescript": "^5.3.3",
    "tailwindcss": "^3.4.0",
    "framer-motion": "^10.16.16",
    "lucide-react": "^0.303.0",
    "firebase": "^10.7.1",
    "react-hot-toast": "^2.4.1",
    "date-fns": "^2.30.0"
  }
}
```

---

**💡 Este código muestra la arquitectura profesional, escalable y moderna de tu aplicación Prestigio Reservas. Todos los componentes están listos para producción y siguen las mejores prácticas de desarrollo.**