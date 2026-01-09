const form = document.getElementById("formReserva");
const lista = document.getElementById("reservas");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const tutor = document.getElementById("tutor").value;
        const animal = document.getElementById("animal").value;
        const especie = document.getElementById("especie").value;
        const servico = document.getElementById("servico").value;
        const data = document.getElementById("data").value;

        if (lista.innerText.includes("Nenhuma")) {
            lista.innerHTML = "";
        }

        const div = document.createElement("div");
        div.innerHTML = `
            <strong>${animal}</strong> (${especie})<br>
            Tutor: ${tutor}<br>
            Serviço: ${servico}<br>
            Data: ${data}
            <hr>
        `;

        lista.appendChild(div);
        alert("Reserva confirmada 🐾");
        form.reset();
    });
}

function login() {
    alert("Login efetuado com sucesso (simulado)");
    window.location.href = "index.html";
}

function registar() {
    alert("Conta criada com sucesso (simulado)");
    window.location.href = "index.html";
}
