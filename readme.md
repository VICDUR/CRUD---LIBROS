# 📚 CRUD de Libros

Aplicación web que implementa un **CRUD completo de libros** utilizando una arquitectura **Frontend + API REST**.  
Permite **crear, consultar, actualizar, eliminar y listar libros** almacenados en una base de datos **MongoDB**.

---

## 🚀 Tecnologías utilizadas

### Backend
- Node.js
- Express
- MongoDB
- Mongoose
- Variables de entorno (.env)

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Fetch API
- Manipulación del DOM

---

## 📌 Funcionalidades

La aplicación permite:

- 📖 **Crear un libro**
- 🔍 **Buscar un libro**
  - por **ID**
  - por **título**
- ✏️ **Actualizar un libro**
- ❌ **Eliminar un libro**
- 📚 **Listar todos los libros**
- 🔄 **Carga dinámica de datos desde la API**
- 🧠 **Manipulación del DOM para actualizar la interfaz**



## 🗂️ Estructura del proyecto

```
LIBROS
│
├── BACK-LIBROS
│   ├── node_modules
│   ├── src
│   │   ├── config
│   │   │   └── db.js
│   │   ├── models
│   │   │   └── Libro.js
│   │   ├── routes
│   │   │   └── libros.js
│   │   └── index.js
│   │
│   ├── .env
│   ├── package.json
│   └── package-lock.json
│
├── FRONT-LIBROS
│   ├── css
│   │   └── style.css
│   ├── js
│   │   ├── api.js
│   │   └── app.js
│   └── index.html
│
└── readme.md
```

## ⚙️ Configuración del Backend

### 1️⃣ Instalar dependencias

```bash
npm install
2️⃣ Configurar variables de entorno

Crear un archivo .env:

MONGO_URI=tu_cadena_de_conexion
PORT=3000
3️⃣ Ejecutar servidor
npm run dev

El servidor iniciará en:

http://localhost:3000
🌐 Endpoints de la API
Obtener todos los libros
GET /libros
Obtener libro por ID
GET /libros/:id
Crear libro
POST /libros

Body:

{
  "titulo": "Clean Code",
  "autor": "Robert C. Martin",
  "paginas": 450
}