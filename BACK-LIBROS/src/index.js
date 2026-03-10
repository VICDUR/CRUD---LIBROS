import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import librosRouter from "./routes/libros.js";

// configurar las variables de entorno
dotenv.config();

// Creando una instancian de express
const app = express();

// Agregando un middleware para escribir json
app.use(express.json());
// Middleware habilita cors
app.use(cors());
// Conexion a MongoDB
connectDB();

// Rutas
app.get("/", (req, resp) => {
  resp.send("Bienvenido a las api de libros");
});

app.use("/libros", librosRouter);

app.listen(3000, () => {
  console.log("Servido ejeutando se en http://localhost:3000/");
});
