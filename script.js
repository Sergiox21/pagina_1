```javascript
const productoSelect = document.getElementById("producto");
const cremasDiv = document.getElementById("cremasDiv");
const caldoDiv = document.getElementById("caldoDiv");
const cremasOpciones = document.getElementById("cremasOpciones");

const opcionesCremas = {
  broaster: ["Ají", "Mayonesa", "Ketchup", "Mostaza"],
  salchipapa: ["Ají", "Mayonesa", "Ketchup"],
  plancha: [], // Pollo a la Plancha no lleva cremas
  mollejitas: ["Ají", "Mayonesa", "Otros"],
  hamburguesa: ["Ají", "Mayonesa", "Ketchup", "Mostaza"],
};

productoSelect.addEventListener("change", function() {
  cremasOpciones.innerHTML = "";
  cremasDiv.style.display = "none";
  caldoDiv.style.display = "none";

  const producto = this.value;

  if (producto.includes("Broaster")) {
    mostrarCremas("broaster");
  } else if (producto === "Salchipapa") {
    mostrarCremas("salchipapa");
  } else if (producto === "Pollo a la Plancha") {
    // no muestra nada
  } else if (producto === "Mollejitas") {
    mostrarCremas("mollejitas");
  } else if (producto === "Hamburguesa") {
    mostrarCremas("hamburguesa");
  } else if (producto === "Caldo de Gallina") {
    caldoDiv.style.display = "block";
  }
});

function mostrarCremas(tipo) {
  const lista = opcionesCremas[tipo];
  lista.forEach(c => {
    const label = document.createElement("label");
    label.innerHTML = `<input type="checkbox" value="${c}"> ${c}`;
    cremasOpciones.appendChild(label);
  });
  cremasDiv.style.display = "block";
}

document.getElementById("pedidoForm").addEventListener("submit", function(e){
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const direccion = document.getElementById("direccion").value;
  const telefono = document.getElementById("telefono").value;
  const producto = productoSelect.value;

  let cremas = [];
  document.querySelectorAll("#cremasDiv input:checked").forEach(el => {
    cremas.push("- " + el.value);
  });

  let extrasCaldo = [];
  if (producto === "Caldo de Gallina") {
    document.querySelectorAll("#caldoDiv input:checked").forEach(el => {
      extrasCaldo.push("- " + el.value);
    });
  }

  let mensaje = "📢 *Nuevo Pedido - La Esquina del Sabor*%0A";
  mensaje += "👤 Nombre: " + nombre + "%0A";
  mensaje += "📍 Dirección: " + direccion + "%0A";
  mensaje += "📞 Teléfono: " + telefono + "%0A%0A";
  mensaje += "🍽️ *Productos:*%0A- " + producto + "%0A%0A";

  if (cremas.length > 0) {
    mensaje += "🥫 *Cremas:*%0A" + cremas.join("%0A") + "%0A%0A";
  }

  if (extrasCaldo.length > 0) {
    mensaje += "🥣 *Para el Caldo:*%0A" + extrasCaldo.join("%0A") + "%0A%0A";
  }

  mensaje += "💳 *Pago por Yape*";

  const numero = "51967480594"; // tu número
  const url = "https://wa.me/" + numero + "?text=" + mensaje;
  window.open(url, "_blank");
});
```
