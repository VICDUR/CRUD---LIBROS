const API_URL = "http://localhost:3000/libros/";

export async function crearLibro(titulo, autor, paginas) {
  const resp = await fetch(`${API_URL}newBook`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },

    body: JSON.stringify({ titulo, autor, paginas }),
  });
  return resp.json();
}

export async function obtenerLibros() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function obtenerLibroId (id){
  const res = await fetch(`${API_URL}${id}`)
  return res.json();
}


// eliminar el libro con id
export async function eliminarLibro(id) {
  const res = await fetch(`${API_URL}${id}`, {
    method: "DELETE"
  });
  return res.json();
}

// actualizar un libro

export async function actualizarLibro(id, titulo, autor, paginas){
  const res = await fetch(`${API_URL}${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ titulo, autor, paginas })
  });

  return res.json();
}