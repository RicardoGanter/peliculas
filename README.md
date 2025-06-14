# Scalable Next.js Base

Una base sólida y escalable para aplicaciones Next.js construida con las mejores prácticas y tecnologías modernas.

## 🚀 Stack Tecnológico

- **Framework**: Next.js 15 con App Router
- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS 4, shadcn/ui
- **Validación**: Zod
- **Formularios**: React Hook Form
- **Animaciones**: Framer Motion
- **Autenticación**: JWT con cookies httpOnly usando jose
- **Icons**: Lucide React
- **Linting**: ESLint con reglas personalizadas

## 📁 Estructura del Proyecto

\`\`\`
src/
├── app/                    # App Router de Next.js
│   ├── globals.css        # Estilos globales
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página de inicio
│   ├── login/             # Página de login
│   ├── register/          # Página de registro
│   └── dashboard/         # Dashboard protegido
├── components/            # Componentes reutilizables
│   ├── ui/               # Componentes base de UI
│   └── forms/            # Componentes de formularios
├── hooks/                # Custom hooks
├── lib/                  # Utilidades y configuraciones
├── schemas/              # Esquemas de validación Zod
├── server/               # Server Actions
├── types/                # Definiciones de tipos TypeScript
└── middleware.ts         # Middleware de autenticación
\`\`\`

## 🏗️ Arquitectura

El proyecto sigue los principios de **Clean Architecture**:

### Domain Layer (Dominio)
- \`types/\`: Entidades y tipos de dominio
- \`schemas/\`: Reglas de validación de negocio

### Application Layer (Aplicación)
- \`hooks/\`: Lógica de aplicación reutilizable
- \`server/\`: Server Actions (casos de uso)

### Infrastructure Layer (Infraestructura)
- \`lib/\`: Utilidades, configuraciones y adaptadores
- \`middleware.ts\`: Middleware de autenticación

### Presentation Layer (Presentación)
- \`components/\`: Componentes de UI
- \`app/\`: Páginas y layouts

## 🛠️ Instalación

1. **Clonar el repositorio**
   \`\`\`bash
   git clone <repository-url>
   cd scalable-nextjs-base
   \`\`\`

2. **Instalar dependencias**
   \`\`\`bash
   npm install
   \`\`\`

3. **Configurar variables de entorno**
   \`\`\`bash
   cp .env.local.example .env.local
   \`\`\`
   
   Edita \`.env.local\` con tus valores:
   \`\`\`env
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-make-it-at-least-32-characters-long
   JWT_EXPIRES_IN=7d
   NODE_ENV=development
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   \`\`\`

4. **Ejecutar en desarrollo**
   \`\`\`bash
   npm run dev
   \`\`\`

## 🔐 Sistema de Autenticación

### Características
- **JWT Tokens**: Almacenados en cookies httpOnly
- **Middleware**: Protección automática de rutas
- **Server Actions**: Manejo seguro de autenticación
- **Validación**: Esquemas Zod para formularios

### Rutas Protegidas
- \`/dashboard\`: Requiere autenticación
- \`/profile\`: Requiere autenticación

### Rutas Públicas
- \`/\`: Página de inicio
- \`/login\`: Inicio de sesión
- \`/register\`: Registro

### Uso del Sistema de Auth

\`\`\`tsx
// Obtener usuario actual (Server Component)
import { getCurrentUser } from '@/lib/auth'

export default async function MyPage() {
  const user = await getCurrentUser()
  
  if (!user) {
    redirect('/login')
  }
  
  return <div>Hola {user.name}</div>
}
\`\`\`

## 📝 Formularios y Validación

### Crear un Nuevo Esquema
\`\`\`typescript
// src/schemas/my-schema.ts
import { z } from 'zod'

export const mySchema = z.object({
  name: z.string().min(2, 'Mínimo 2 caracteres'),
  email: z.string().email('Email inválido')
})

export type MyFormData = z.infer<typeof mySchema>
\`\`\`

### Crear Server Action
\`\`\`typescript
// src/server/my-actions.ts
'use server'

import { mySchema } from '@/schemas/my-schema'

export async function myAction(formData: FormData) {
  const rawData = {
    name: formData.get('name') as string,
    email: formData.get('email') as string
  }

  const validatedData = mySchema.safeParse(rawData)

  if (!validatedData.success) {
    return {
      success: false,
      errors: validatedData.error.flatten().fieldErrors
    }
  }

  // Lógica de negocio aquí
  
  return { success: true }
}
\`\`\`

### Usar en Componente
\`\`\`tsx
'use client'

import { useFormState } from '@/hooks/use-form-state'
import { myAction } from '@/server/my-actions'

export function MyForm() {
  const [state, formAction, isPending] = useFormState(myAction)

  return (
    <form action={formAction}>
      {/* Campos del formulario */}
    </form>
  )
}
\`\`\`

## 🎨 Animaciones

### Hooks de Animación Disponibles

\`\`\`tsx
import { useFadeInUp, useStaggerChildren } from '@/hooks/use-animation'

export function AnimatedComponent() {
  const fadeInUp = useFadeInUp()
  const stagger = useStaggerChildren()

  return (
    <motion.div {...fadeInUp}>
      <motion.div {...stagger}>
        {items.map(item => (
          <motion.div key={item.id} variants={itemVariants}>
            {item.content}
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}
\`\`\`

### Crear Nuevas Animaciones
\`\`\`typescript
// src/hooks/use-animation.ts
export function useSlideIn() {
  const controls = useAnimation()

  useEffect(() => {
    controls.start({
      x: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    })
  }, [controls])

  return {
    initial: { x: -100, opacity: 0 },
    animate: controls
  }
}
\`\`\`

## 🎯 Mejores Prácticas Implementadas

### Código
- **TypeScript estricto**: Tipado fuerte en toda la aplicación
- **ESLint personalizado**: Sin semicolons, 2 espacios de indentación
- **Server Components por defecto**: Mejor rendimiento y SEO
- **Server Actions**: Manejo seguro de formularios

### Seguridad
- **Cookies httpOnly**: Tokens JWT seguros
- **Validación en servidor**: Zod en Server Actions
- **Middleware de autenticación**: Protección automática de rutas
- **Sanitización de datos**: Validación estricta de inputs

### Rendimiento
- **SSR por defecto**: Páginas renderizadas en servidor
- **Componentes optimizados**: Lazy loading cuando es necesario
- **Tailwind CSS**: Estilos optimizados y purgeados

### Mantenibilidad
- **Clean Architecture**: Separación clara de responsabilidades
- **Componentes reutilizables**: UI consistente
- **Hooks personalizados**: Lógica reutilizable
- **Tipado fuerte**: Menos errores en runtime

## 🚀 Comandos Disponibles

\`\`\`bash
npm run dev          # Desarrollo
npm run build        # Construcción para producción
npm run start        # Servidor de producción
npm run lint         # Ejecutar ESLint
npm run lint:fix     # Corregir errores de ESLint automáticamente
\`\`\`

## 📦 Extensiones Recomendadas

Para VS Code:
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- TypeScript Importer
- ESLint
- Prettier

## 🔧 Personalización

### Agregar Nuevos Componentes UI
\`\`\`bash
# Instalar componente de shadcn/ui
npx shadcn@latest add [component-name]
\`\`\`

### Modificar Tema
Edita \`src/app/globals.css\` para personalizar colores y variables CSS.

### Agregar Nuevas Rutas Protegidas
Modifica \`src/middleware.ts\`:
\`\`\`typescript
const protectedRoutes = ['/dashboard', '/profile', '/admin']
\`\`\`

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (\`git checkout -b feature/AmazingFeature\`)
3. Commit tus cambios (\`git commit -m 'Add some AmazingFeature'\`)
4. Push a la rama (\`git push origin feature/AmazingFeature'\`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver \`LICENSE\` para más detalles.

## 🆘 Soporte

Si tienes preguntas o necesitas ayuda:
1. Revisa la documentación
2. Busca en los issues existentes
3. Crea un nuevo issue con detalles específicos

---

### Cambios de Librerías
- **jose**: Reemplaza jsonwebtoken para compatibilidad con edge runtime y navegador
- **bcryptjs**: Para hashing de contraseñas compatible con el navegador

**¡Feliz desarrollo! 🚀**
