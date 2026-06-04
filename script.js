function participar(){
    alert("Parabéns! Você entrou no desafio sustentável.");
}

function calcular(){
    let energia = document.getElementById("energia").value;

    let co2 = energia * 0.5;

    document.getElementById("resultado").innerHTML =
    "Emissão estimada: " + co2 + " kg de CO₂";
}
