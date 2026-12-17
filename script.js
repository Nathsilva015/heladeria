const helados = [
    { nombre: "arequipe", precio: 1000, foto: "img/arequipe.png" },
    { nombre: "brownie", precio: 900, foto: "img/brownie.jpg" },
    { nombre: "Chocolate", precio: 800, foto: "img/chocolate.png" },
    { nombre: "Fresa", precio: 750, foto: "img/fresa.jpg" },
    { nombre: "macadamia", precio: 900, foto: "img/macadamia.jpg" },
    { nombre: "Maracuyá", precio: 950, foto: "img/maracuya.jpg" },
    { nombre: "Menta", precio: 850, foto: "img/mint.png" },
    { nombre: "Vainilla", precio: 700, foto: "img/vanilla.png" },
];

function cambiarSabor() {
    let indice = document.getElementById("sabor").value;
    let cantidad = document.getElementById("cantidad").value;


    let helado = helados[indice];

    document.getElementById("foto").src = helado.foto;
    document.getElementById("nombre").innerText = helado.nombre;
    document.getElementById("textoCantidad").innerText = "Cantidad: " + cantidad;
    document.getElementById("textoTotal").innerText = "Total: $" + (helado.precio * cantidad);
}


cambiarSabor();
const sabor = document.getElementById("sabor");
sabor.addEventListener("change", cambiarSabor)

const cantidad = document.getElementById("cantidad");
cantidad.addEventListener("input", cambiarSabor)

function comprar() {
    let indice = document.getElementById("sabor").value;
    let cantidad = document.getElementById("cantidad").value;
    let helado = helados[indice];
    alert("¡Compra exitosa! Pediste " + cantidad + " helado de " + helado.nombre + " por $" + (helado.precio * cantidad));
  }































