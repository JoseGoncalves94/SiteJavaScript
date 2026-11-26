// FUNÇÃO PARA MOSTRAR MENSAGEM

function mostrarMensagem() {

    document.getElementById("mensagem").innerHTML =
        "Olá! Você executou um código JavaScript.";

}


// VARIÁVEIS

function exemploVariavel() {

    let nome = "José Ademir";
    let idade = 31;

    const linguagem = "JavaScript";

    document.getElementById("resultadoVariavel").innerHTML =
        "Nome: " + nome +
        "<br>Idade: " + idade +
        "<br>Linguagem: " + linguagem;

}


// OPERADORES

function calcular() {

    let numero1 = Number(document.getElementById("numero1").value);
    let numero2 = Number(document.getElementById("numero2").value);

    let soma = numero1 + numero2;
    let subtracao = numero1 - numero2;
    let multiplicacao = numero1 * numero2;

    document.getElementById("resultadoCalculo").innerHTML =
        "Soma: " + soma +
        "<br>Subtração: " + subtracao +
        "<br>Multiplicação: " + multiplicacao;

}


// IF / ELSE

function verificarIdade() {

    let idade = Number(document.getElementById("idade").value);

    if (idade >= 18) {

        document.getElementById("resultadoIdade").innerHTML =
            "Você é maior de idade.";

    } else {

        document.getElementById("resultadoIdade").innerHTML =
            "Você é menor de idade.";

    }

}


// FOR

function contar() {

    let resultado = "";

    for (let i = 1; i <= 10; i++) {

        resultado += i + " ";

    }

    document.getElementById("contador").innerHTML =
        resultado;

}


// VETOR

function mostrarVetor() {

    let frutas = ["Maçã", "Banana", "Laranja", "Uva"];

    document.getElementById("resultadoVetor").innerHTML =
        frutas.join(" - ");

}


// FUNÇÃO

function saudacao() {

    let nome = document.getElementById("nome").value;

    if (nome == "") {

        document.getElementById("resultadoNome").innerHTML =
            "Digite seu nome.";

    } else {

        document.getElementById("resultadoNome").innerHTML =
            "Olá, " + nome + "! Seja bem-vindo.";

    }

}


// VALIDAÇÃO DO FORMULÁRIO

function validarFormulario(event) {

    event.preventDefault();

    let nome = document.getElementById("nomeForm").value;
    let email = document.getElementById("emailForm").value;
    let idade = document.getElementById("idadeForm").value;

    if (nome == "" || email == "" || idade == "") {

        document.getElementById("resultadoFormulario").innerHTML =
            "Preencha todos os campos.";

    } else {

        document.getElementById("resultadoFormulario").innerHTML =
            "Formulário enviado com sucesso!";

    }

}


// MANIPULAÇÃO DO DOM

function alterarTexto() {

    document.getElementById("textoDOM").innerHTML =
        "O texto foi alterado utilizando JavaScript!";

}


// LOCAL STORAGE

function salvarDado() {

    let dado = document.getElementById("dado").value;

    localStorage.setItem("meuDado", dado);

    document.getElementById("resultadoStorage").innerHTML =
        "Informação salva com sucesso.";

}


function mostrarDado() {

    let dado = localStorage.getItem("meuDado");

    if (dado != null) {

        document.getElementById("resultadoStorage").innerHTML =
            "Informação salva: " + dado;

    } else {

        document.getElementById("resultadoStorage").innerHTML =
            "Nenhuma informação foi salva.";

    }

}