// display
const display = document.getElementById('display');


// numeros:
const um = document.getElementById('um');
const dois = document.getElementById('dois');
const tres = document.getElementById('tres');
const quatro = document.getElementById('quatro');
const cinco = document.getElementById('cinco');
const seis = document.getElementById('seis');
const sete = document.getElementById('sete');
const oito = document.getElementById('oito');
const nove = document.getElementById('nove');
const zero = document.getElementById('zero');

// operadores:
const soma = document.getElementById('soma');
const subtracao = document.getElementById('subtracao');
const multiplicacao = document.getElementById('multiplicacao');
const divisao = document.getElementById('divisao');
const porcentagem = document.getElementById('porcentagem');
const ponto = document.getElementById('ponto');
const limparElementos = document.getElementById('limpar');
const resultado = document.getElementById('resultado');

// mostrar cliques no display
um.addEventListener('click', () => display.innerText += '1');
dois.addEventListener('click', () => display.innerText += '2');
tres.addEventListener('click', () => display.innerText += '3');
quatro.addEventListener('click', () => display.innerText += '4');
cinco.addEventListener('click', () => display.innerText += '5');
seis.addEventListener('click', () => display.innerText += '6');
sete.addEventListener('click', () => display.innerText += '7');
oito.addEventListener('click', () => display.innerText += '8');
nove.addEventListener('click', () => display.innerText += '9');
zero.addEventListener('click', () => display.innerText += '0');
ponto.addEventListener('click', () => display.innerText += '.');

// valores para o calculo
let numero1 = '';
let numero2 = '';
let operador = '';

// Função para tratar clique dos operadores e mostrar no display
function operadorClick(op) {
    if(display.innerText === '') return; // evita clicar operador sem número
    numero1 = display.innerText;
    operador = op;
    display.innerText = numero1 + ' ' + operador + ' ';
}

// operadores
soma.addEventListener('click', () => operadorClick('+'));
subtracao.addEventListener('click', () => operadorClick('-'));
multiplicacao.addEventListener('click', () => operadorClick('*'));
divisao.addEventListener('click', () => operadorClick('/'));

// calcular
function calcular() {
    if (operador === '') return;

    // pegar apenas o número depois do operador
    let partes = display.innerText.split(operador);
    if(partes.length < 2 || partes[1].trim() === '') {
        display.innerText = 'Erro';
        return;
    }

    numero2 = partes[1].trim();

    let n1 = parseFloat(numero1);
    let n2 = parseFloat(numero2);

    if(isNaN(n1) || isNaN(n2)){
        display.innerText = 'Erro';
        return;
    }

    let resultadoFinal = 0;

    // condicoes para calculo
    if(operador === '+'){
        resultadoFinal = n1 + n2;
    } else if(operador === '-'){
        resultadoFinal = n1 - n2;
    } else if(operador === '*'){
        resultadoFinal = n1 * n2;
    } else if(operador === '/'){
        if(n2 === 0){
            display.innerText = 'Não é possível dividir por zero';
            return; // pra evitar divisap por zero
        }
        resultadoFinal = n1 / n2;
    }

    display.innerText = resultadoFinal;
    numero1 = resultadoFinal;
    operador = '';
}

resultado.addEventListener('click', calcular);

// Limpar
limparElementos.addEventListener('click', () => {
    numero1 = '';
    numero2 = '';
    operador = '';
    display.innerText = '';
});
