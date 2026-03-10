import { crearLibro, obtenerLibroId, obtenerLibros, eliminarLibro, actualizarLibro} from "./api.js";

const btncrear = document.getElementById("crearLibro"); 
const btnActualizar = document.getElementById("actualizarLibro"); 
const btnCancelar = document.getElementById("cancelarLibro");
const inputTitulo = document.getElementById("titulo"); 
const inputAutor = document.getElementById("autor");
const inputPaginas = document.getElementById("paginas");
const libroId = document.getElementById("libroId");

const buscarLibro = document.getElementById("buscarLibro");
const buscarTitulo = document.getElementById("buscarTitulo");
const buscarId = document.getElementById("buscarId");
const resultadoLibro = document.getElementById('resultadoLibro');
const btnBuscarLibro = document.querySelector(".btnBuscarLibro");

const form = document.getElementById("form-libro");
const listaLibros = document.getElementById("lista-libros");


async function buscarUnLibro(e) {
  e.preventDefault();

  resultadoLibro.innerHTML = "";
  const li = document.createElement("li");
  const valor = buscarLibro.value.trim();

  try {

    switch (true) {

      case buscarId.checked && valor.length === 24:
        const libroId = await obtenerLibroId(valor);
        li.innerHTML = `<span><strong>${libroId.titulo}</strong> - ${libroId.autor} - ${libroId.paginas}</span>`;
        break;

      case buscarTitulo.checked && valor.length > 0:
        const libros = await obtenerLibros();
        console.log(libros)
        const libro = libros.find(libro => libro.titulo.toLowerCase() === valor.toLowerCase());
        if(!libro) throw new Error('No hay libros con ese titulo')
        li.innerHTML = `<span><strong>${libro.titulo}</strong> - ${libro.autor} - ${libro.paginas}</span>`;
        break;

      default:
        li.innerHTML = `<span>Búsqueda inválida, llena bien todos los espacios</span>`;
    }

  } catch (error) {
    li.innerHTML = `<span>No hay datos  de libro con esa información</span>`;
  }

  resultadoLibro.appendChild(li);
  buscarLibro.value = "";
};


function editLibro (libro){
  libroId.value = libro._id
  inputTitulo.value = libro.titulo;
  inputAutor.value = libro.autor;
  inputPaginas.value = libro.paginas;
  btncrear.style.display = "none";
  btnActualizar.style.display = "inline-block";
  btnCancelar.style.display = "inline-block";
  document.querySelector(".modifyH2").textContent = 'Actualizar Información Del Libro';
};

function cancelActualizar (){
  btnActualizar.style.display = 'none';
  btnCancelar.style.display = 'none';
  btncrear.style.display = 'inline-block';
  form.reset();
   document.querySelector(".modifyH2").textContent = 'Crear un Libro';

};


form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const titulo = inputTitulo.value;
  const autor = inputAutor.value; 
  const paginas = inputPaginas.value;

  await crearLibro(titulo, autor, paginas);
  form.reset();
  cargarLibros();
});



async function cargarLibros() {
  const libros = await obtenerLibros();
  listaLibros.innerHTML = "";

  if (libros.length === 0) {
    listaLibros.innerHTML = "<li>No hay libros registrados</li>";
    return;
  }

  libros.forEach((libro) => {
    const li = document.createElement("li");
    li.innerHTML = `
    <span><strong>${libro.titulo}</strong> - ${libro.autor} - ${libro.paginas}</span>
    <button class="btnEditar" data-id="${libro.id}">Editar</button>
    <button class="btnCancelar" data-id="${libro.id}">Eliminar</button>
    `;
    li.querySelector('.btnEditar').addEventListener("click", async()=>{
      editLibro(libro);
    })
    li.querySelector(".btnCancelar").addEventListener("click", async () => {
      if (confirm("Seguro deseas eliminar el libro")) {
        // eliminar el libro
        await eliminarLibro(libro._id);
        cargarLibros();
      }
    });
    listaLibros.appendChild(li);
  });
}

async function actualizar (){
  if(!inputTitulo.value || !inputAutor.value || !inputPaginas.value){
    alert('Completa todos los campos')
    return;
  }

  try {
    const id = libroId.value;

    await actualizarLibro(
      id,
      inputTitulo.value,
      inputAutor.value,
      inputPaginas.value
    );

    form.reset();
    cargarLibros();
    cancelActualizar()

  } catch (error) {
    console.error(error);
  }
}





document.addEventListener("DOMContentLoaded", cargarLibros);
btnCancelar.addEventListener('click', cancelActualizar);
btnBuscarLibro.addEventListener('click', buscarUnLibro);
btnActualizar.addEventListener('click', actualizar);