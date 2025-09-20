// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let listaDeAmigos = [];
let html = {
    textBox: document.getElementById("amigo"),
    lista: document.getElementById("listaAmigos"),
    resultado: document.getElementById("resultado")
}


function agregarAmigo() {

    let nuevoNombre = html.textBox.value;
    if (esUnNombreValido(nuevoNombre)) {
        listaDeAmigos.push(nuevoNombre);
        html.textBox.value = "";
        mostrarListaAmigos();

    } else {
        alert("Ingrese un nombre valido");
    }

};

function mostrarListaAmigos() {
    html.lista.innerHTML = "";
    listaDeAmigos.forEach(amigo => {
        html.lista.innerHTML += `<li>${amigo}</li>`;
    });
}

function sortearAmigo() {
    if (listaDeAmigos.length > 1) {
        let numeroGanador = Math.floor(Math.random() * (listaDeAmigos.length));
        let amigoGanador = listaDeAmigos[numeroGanador];
        html.resultado.innerHTML = `<li>El amigo secreto es: ${amigoGanador}</li>`;
        console.log(amigoGanador);
        listaDeAmigos.splice(numeroGanador, 1);
        mostrarListaAmigos();
        return;
    }

    alert("Se necesita mas de un nombre para iniciar");

}

function esUnNombreValido(nuevoNombre) {

    if (nuevoNombre.length < 3 || nuevoNombre === null) {
        return false;
    }

    if (listaDeAmigos.includes(nuevoNombre)) {
        return false;
    }

    return true;
}
