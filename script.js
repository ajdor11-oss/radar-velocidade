function verificarVelocidade() {
    let velocidade = document.getElementById("campo-velocidade").value;
    let resultado = document.getElementById("resultado");

    if (velocidade == "") {
        alert("Por favor, digite um valor de velocidade.");
        return;

    }

    if (velocidade >= 60) {
        resultado.innerHTML = "Velocidade acima do permitido. Você foi multado!";
        resultado.style.color = "red";
    } else {
        resultado.innerHTML = "Velocidade dentro do permitido. Tenha uma Boa Viagem!";
        resultado.style.color = "green";
    }
}    