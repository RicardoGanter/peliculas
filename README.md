# 🌟 Proyecto Next.js - Starter Template

Un template moderno y completo para aplicaciones Next.js con autenticación, dashboard y mejores prácticas.

## 🚀 Guía de Inicio Rápido

### Prerrequisitos
- Node.js 18+
- pnpm (requerido)

### Instalación
```bash
# recuerda que sin las .env no funcionara :o

# Instalar dependencias
pnpm i

# Generar cliente de base de datos
pnpm db:generate

# Iniciar servidor de desarrollo
pnpm dev
```

¡Listo! Tu aplicación estará disponible en `http://localhost:3000`

## 🛠️ Stack Tecnológico

| Categoría | Tecnología |
|-----------|------------|
| **Framework** | Next.js 15 con App Router |
| **Frontend** | React 18, TypeScript |
| **Styling** | Tailwind CSS 4, shadcn/ui |
| **Database** | Prisma ORM |
| **Validación** | Zod |
| **Formularios** | React Hook Form |
| **Animaciones** | Framer Motion |
| **Icons** | Lucide React |
| **Linting** | ESLint personalizado |

## 📁 Estructura del Proyecto

```
src/
├── app/                    # App Router de Next.js
│   ├── globals.css        # Estilos globales
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página de inicio
│   ├── login/             # Autenticación
│   ├── register/          # Registro de usuarios
│   └── dashboard/         # Dashboard protegido
├── components/            # Componentes reutilizables
│   ├── ui/               # Componentes base (shadcn/ui)
│   └── forms/            # Formularios personalizados
├── hooks/                # Custom hooks
├── lib/                  # Utilidades y configuraciones
├── schemas/              # Validaciones con Zod
├── server/               # Server Actions
├── types/                # Tipos TypeScript
└── middleware.ts         # Middleware de autenticación
```

## ✨ Características

- 🔐 **Autenticación completa** con middleware de protección
- 📱 **Responsive design** con Tailwind CSS
- 🎨 **Componentes UI** pre-construidos con shadcn/ui
- 🔄 **Server Actions** para manejo seguro de formularios
- 📊 **Dashboard** con navegación protegida
- 🚀 **Server Components** por defecto para mejor rendimiento
- 🔍 **TypeScript estricto** con tipado fuerte
- 🎯 **ESLint personalizado** (sin semicolons, 2 espacios)

## 🛠️ Comandos Útiles

```bash
# Desarrollo
pnpm dev              # Servidor de desarrollo
pnpm build            # Build de producción
pnpm start            # Servidor de producción

# Base de datos
pnpm db:generate      # Generar cliente Prisma
pnpm db:push          # Sincroniza el esquema. ⚠️ Ojo, que Aplica los cambios en la base de datos real ☠️

# Código
pnpm lint             # Ejecutar ESLint
```

## 🚀 Proceso de Commit y Push

Para evitar problemas con el linting y mantener el código limpio, sigue estos pasos:

### 1. Preparar los cambios
```bash
# Agregar archivos al staging
git add .

# O agregar archivos específicos
git add archivo1.ts archivo2.tsx
```

### 2. Hacer commit
```bash
git commit -m "Descripción del commit"
```
**Nota:** Antes de completar el commit, se ejecutará automáticamente `lint-staged`, que corrige automáticamente los errores fixables con ESLint y verifica los restantes. Si quedan errores que no se pueden corregir automáticamente, se mostrarán las alertas y el commit se cancelará.

### 3. Verificar y corregir si es necesario
Si el commit falla por errores de ESLint:
- Revisa los errores mostrados
- Corrige manualmente los problemas
- Vuelve a intentar el commit

### 4. Hacer push
```bash
git push origin main
```

**Consejo:** Mantén commits pequeños y descriptivos para facilitar el proceso de revisión.

## 🧩 Extensiones VS Code Recomendadas

- Tailwind CSS IntelliSense
- TypeScript Importer
- ESLint
- Prettier
- Prisma
- Pretty TypeScript Errors
- Readme Pattern

⭐ **¡Dale una estrella si te gusta el proyecto! :D**