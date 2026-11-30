const form = document.getElementById("form-imc");
const resultadoDiv = document.getElementById("resultado");

form.addEventListener("submit", function(event){
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    if(isNaN(peso) || isNaN(altura) || altura <= 0 ){
        alert("Insira valores válidos!");
        return;
    }

    const imc = peso / (altura * altura);
    const imcFormatado = imc.toFixed(2);

    let classificacao = "";
    let corClasse = "";

    if(imc < 18.5){
        classificacao = "Abaixo do peso";
        corCLasse = "cor-azul";
    } else if (imc >= 18.5 && imc < 25){
        classificacao = "Peso normal";
        corCLasse = "cor-verde";
    } else if (imc >= 25 && imc < 30){
        classificacao = "Sobrepeso";
        corClasse = "cor-laranja";
    } else{
        classificacao = "Obesidade";
        corClasse = "cor-vermelho"
    }

    resultadoDiv.calssName = "";

    resultadoDiv.classList.add(corCLasse);
    resultadoDiv.style.display = "block";

    resultadoDiv.innerHTML = `
    <p>Olá, <strong>${nome}</strong>!</p>
    <p>Seu IMC é ${imcFormatado} `
});