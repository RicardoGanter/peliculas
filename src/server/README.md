# 🔒 Safe Actions - API

## 📁 Estructura de Carpetas (REGLAS)

### 🎯 Patrón Obligatorio en `/server`
```
/server
  /user
    create-user.ts     // Crear cuenta
    login-user.ts      // Autenticar
    logout-user.ts     // Cerrar sesión
    get-user.ts        // Obtener datos
    update-user.ts     // Actualizar perfil
    delete-user.ts     // Eliminar cuenta
    reset-password.ts  // Reset password
  
  /product
    create-product.ts  // Crear producto
    get-products.ts    // Listar productos
    get-product.ts     // Detalle producto
    update-product.ts  // Actualizar
    delete-product.ts  // Eliminar
    
  /order
    create-order.ts    // Crear orden
    get-orders.ts      // Listar órdenes
    get-order.ts       // Detalle orden
    cancel-order.ts    // Cancelar
    update-order.ts    // Actualizar
```

### ✅ Reglas de Nomenclatura
- **Carpeta**: Nombre del contexto en singular (`user`, `poduct`, `order`)
- **Archivo**: Acción específica en inglés con guion (`create-user.ts`, `update-user.ts`, `delete-user.ts`, `get-user.ts`)

### 🚫 Lo que NO hacer
```
❌ /users/createUser.ts
❌ /user/crear-usuario.ts  
❌ /usuario/crearUsuario.ts
✅ /usuario/create-user.ts
```

## ¿Por qué?
**Antes**: API Routes con mucho código → **Ahora**: Safe Actions con validación automática

## 🚀 Uso Básico

### 1. Import obligatorio
```javascript
import { actionClient } from "@/lib/safe-actions"  // 🔥 SIEMPRE
```

### 2. Estructura
```javascript
"use server" // archivo solamente de servidor(no se entrega al cliente), por eso se utiliza como api

export const createUserAction = actionClient
  .inputSchema(registerSchema)  // 🔍 Validador Zod (aqui se ponen las reglas BASICAS, si no se cumplen no se llevara acabo el codigo)
  .action(async ({ parsedInput: { email, password } }) => {
    // Tu lógica aquí - datos ya validados ✅
  })
```

## 🔑 Partes Clave
- **`actionClient`**: 🔥 Import obligatorio en cada acción
- **`inputSchema`**: 🔍 Valida datos automáticamente con Zod
- **`action`**: 🎯 la logica que tu creas para llevar acabo la api

## ✅ Flujo
Frontend → Schema valida → Action ejecuta → Respuesta

## Como se consume en el front-end ?
```js
// simplemente se llama a la api que creaste
import { createUserAction } from '@/app/server/usuario/create'
const result = await createUserAction(data) // ⚠️ OJO recordar que tiene que ser async
```

### 📦 Tipos de Respuesta
Safe Actions siempre retorna 3 posibles datos al front-end:
```js
result.data = que es la respuesta de la api que tu das.
result.serverError // Error del servidor, puede ser por ejemplo que se cayo el servidor, esto lo maneja la libreria de manera automatica.
result.validationErrors // Este se retorna en el caso que envies datos que nose cumplan en el schema validador en nuestro caso validamos principalmente en el frontend (con react-form) asi que si falla en el front puede que ser por alguien con malas intenciones asi que omite esta parte para integrar en el front.  aqui un ejemplo de como se hace en el front
```

## 📝 Ejemplo Completo

**Schema:**
```javascript
// schema/register-schema.js
import { z } from "zod"

export const registerSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Mínimo 6 caracteres")
})
```

**Action:**
```javascript
// server/usuario/create.ts
"use server"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"
import { actionClient } from "@/lib/safe-actions"
import { registerSchema } from "@/schema/register-schema"

export const createUserAction = actionClient
  .inputSchema(registerSchema)
  .action(async ({ parsedInput: { email, password } }) => {
    const existingUser = await prisma.user.findUnique({ where: { email } })
    if (existingUser) return { error: "Usuario ya existe" }
   
    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await prisma.user.create({
      data: { email, password: hashedPassword }
    })
   
    return { success: true, user: { id: user.id, email: user.email } }
  })
```

**Frontend:**
```javascript
// components/RegisterForm.jsx
import { createUserAction } from "@/server/usuario/create"

const result = await createUserAction({ email, password })
if (result.serverError) console.log(result.serverError)
else console.log("✅ Usuario creado:", result.data)
```