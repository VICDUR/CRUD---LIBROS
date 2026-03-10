import express from "express";
import Libro from "../models/Libro.js";

const router = express.Router();

router.post("/newBook", async (req, resp) => {
  const newLibro = new Libro({
    titulo: req.body.titulo,
    autor: req.body.autor,
    paginas: req.body.paginas,
  });
  try {
    await newLibro.save();
    resp.json(newLibro);
  } catch (error) {
    resp.status(500).send("Error al guardar el libro");
  }
});

// Consultar un libro por su id

router.get("/:id", async (req, resp) => {
  try {
    const libro = await Libro.findById(req.params.id);
    if (libro) {
      resp.json(libro);
    } else {
      resp.status(404).send("libro no encontrado");
    }
  } catch (error) {
    resp.status(500).send("Error al buscar el libro");
  }
});

// Consultar el listado de todos los libros
router.get("/", async (req, resp) => {
  try {
    const libros = await Libro.find();
    resp.json(libros);
  } catch (error) {
    resp.status(500).send("Error con los libros");
  }
});
// actualizar un libro

router.put("/:id", async (req, resp) => {
  try {
    const libro = await Libro.findByIdAndUpdate(
      req.params.id,
      {
        titulo: req.body.titulo,
        autor: req.body.autor,
        paginas: req.body.paginas,
      },
      { new: true }, // Este true vuelve un libro actualizado
    );
    if (libro) {
      resp.json(libro);
    } else {
      resp.status(404).send("Error al actualizar el libro");
    }
  } catch (error) {
    resp.status(500).send("Error al actualizar");
  }
});
// Consultar el listado de todos los libros



router.delete("/:id", async (req, res) => {
  try {
    const libro = await Libro.findByIdAndDelete(req.params.id);

    if (!libro) {
      return res.status(404).json({ mensaje: "Libro no encontrado" });
    }

    res.json({ mensaje: "Libro eliminado correctamente" });

  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar el libro" });
  }
});


export default router;
