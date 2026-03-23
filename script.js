let tareas = [];

function agregarTarea() {
  let input = document.getElementById("tareaInput");
  let texto = input.value.trim();

  if (texto === "") {
    alert("Escribe una tarea");
    return;
  }

  tareas.push({ texto, completada: false });
  input.value = "";
  mostrarTareas();
}

function mostrarTareas() {
  let lista = document.getElementById("listaTareas");
  lista.innerHTML = "";

  tareas.forEach((tarea, index) => {
    let li = document.createElement("li");
    li.textContent = tarea.texto;

    if (tarea.completada) {
      li.classList.add("completada");
    }

    li.onclick = () => toggleTarea(index);

    lista.appendChild(li);
  });
}

function toggleTarea(index) {
  tareas[index].completada = !tareas[index].completada;
  mostrarTareas();
}

function borrarTodo() {
  tareas = [];
  mostrarTareas();
}

function calcular(op) {
  let n1 = Number(document.getElementById("num1").value);
  let n2 = Number(document.getElementById("num2").value);
  let resultado = 0;

  if (op === "+") resultado = n1 + n2;
  if (op === "-") resultado = n1 - n2;
  if (op === "*") resultado = n1 * n2;
  if (op === "/") resultado = n2 !== 0 ? n1 / n2 : "Error";

  document.getElementById("resultado").textContent = resultado;
}