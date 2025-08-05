function sortear() {
    let quantidade = parseInt (document.getElementById("quantidade").value);
    let doNumero = parseInt (document.getElementById("de").value);
    let ateONumero= parseInt (document.getElementById("ate").value);
    let exibirNumeroSorteado = (document.getElementById("resultado"));

      if (doNumero >= ateONumero) {
    alert('Campo "Do número" deve ser inferior ao campo "Até o número". Verifique!');
    return;
  }

  if (quantidade > (ateONumero - doNumero + 1)) {
    alert('Campo "Quantidade" deve ser menor ou igual ao intervalo informado no campo "Do número" até o campo "Até o número". Verifique!');
    return;
  }
   
    let sorteados = [];
    let numeroAleatorio;

    for (let i = 0; i < quantidade; i++) {
        let numeroAleatorio = obterNumeroAleatorio (doNumero, ateONumero);

        while (sorteados.includes(numeroAleatorio)) {
            numeroAleatorio = obterNumeroAleatorio (doNumero, ateONumero);

        }

        sorteados.push (numeroAleatorio);
      

}

let palavraSorteado = quantidade > 1 ? "Sorteados" : "Sorteado";
let palavraNumero = quantidade > 1 ? "Números" : "Número"
exibirNumeroSorteado.innerHTML = `<label class="texto__paragrafo">${palavraNumero} ${palavraSorteado}: ${sorteados.join(", ")}</label>`;
console.log (sorteados);
statusBotao ();



function obterNumeroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
}

function statusBotao() {

    let botao = document.getElementById("btn-reiniciar");
    if (botao.classList.contains("container__botao-desabilitado")) {
        botao.classList.remove("container__botao-desabilitado");
        botao.classList.add("container__botao");   
    }

     else {  
        botao.classList.remove("container__botao")
        botao.classList.add("container__botao-desabilitado");
    }
}

function reiniciar () {

document.getElementById("quantidade").value= ''
document.getElementById("de").value = ''
document.getElementById("ate").value = ''
document.getElementById("resultado"). innerHTML = '<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>'
statusBotao();

}