const nome = document.querySelector("#nome");
const nota01 = document.querySelector("#nota01");
const nota02 = document.querySelector("#nota02");
const resultado = document.querySelector("#resultado");
const btnEnviar = document.querySelector("#btn-enviar");
const btnLimpar = document.querySelector("#btn-limpar");

function calcularMedia(n1, n2, n3) {
  
  return (n1 + n2 + n3) / 3;
}


function mostrarResultado(nome, n1, n2, n3, media) {
  
  const msgAprovado = `
    <div class="aprovado">
      <h2><strong>Nome do Aluno:</strong> ${nome}</h2>
      <div><strong>Notas:</strong> ${n1}, ${n2}, ${n3},</div>
      <div><strong>Média:</strong> ${media.toFixed(2)}</div>
      <div class="status">
        <div><strong>Parabéns você está</strong></div>
        <div><strong>🎉🎉🎉 Aprovado 🎉🎉🎉</strong></div>
        <div>🤪🤪👻👻🎃🎃🩻🩻👽👽🤡🤡</div>
      </div>
    </div>
  `;

  const msgReprovado = `
    <div class="reprovado">
      <h2><strong>Aluno:</strong> ${nome}</h2>
      <div><strong>Notas:</strong> ${n1}, ${n2}, ${n3},</div>
      <div><strong>Média:</strong> ${media.toFixed(2)}</div>
      <div class="status">
        <div><strong>Você está</strong></div>
        <div><strong>😭😭😭 Reprovado 😭😭😭 </strong></div>
        <!-- Dica pedagógica: considere substituir esta linha por uma mensagem respeitosa/educativa. -->
        <div>Seu burro! 💩💩😈😈☠️☠️💩💩</div>
      </div>
    </div>
  `;

  
  if (media < 7) {
    /*
      Pergunta 6:
      O return abaixo irá mostrar a mensagem de aprovado mas o que
      está faltando depois do ponto para mostra essa mensagem no html
    */
    resultado.innerHTML = msgReprovado;
    return;
  }

  /*
    Pergunta 7:
    O return abaixo irá mostrar a mensagem de aprovado mas o que
    está faltando depois do ponto para mostra essa mensagem no html
  */
  resultado.innerHTML = msgAprovado;
}

/*
  Pergunta 8:
  Adicione o ouvinte de evento de CLIQUE no botão enviar.
  Complete o método e o tipo do evento:
  depois do ponto precisa ter o escutador de evento.
  dentro das aspas precisa ter o evento de .......
*/
btnEnviar.addEventListener("click", (e) => {
  /*
    Pergunta 9:
    Para impedir o comportamento padrão do formulário precisamos
    utilizar o que depois do ponto.
  */
  e.preventDefault();

  /*
    Pergunta 10:
    Capture os valores digitados:
    - Nas 4 const abaixo precisam pegar o valor dos campos inputs
    do html, depois do ponto precisa ter o que?
    - Para as notas precisamos tranfromar em numeros porque estão
    como string, o que você precisa colocar antes dos parenteses
    com a primeira letra maiuscula?
  */
  const nomeVal = nome.value;
  const n1 = Number(nota01.value);
  const n2 = Number(nota02.value);
  const n3 = Number(nota03.value);

  /*
    Pergunta 11:
    Calcule a média chamando a função criada na Pergunta 1,
    passando os TRÊS pareametros corretos.
    Quais as consts que você irá colocar nos parenteses na função
    calcularMedia para que retorne a media
  */
  const media = calcularMedia(n1, n2, n3);

  /*
    Pergunta 12:
    Chame a função que mostra o resultado (Pergunta 3),
    passando TODOS os paremetros, acima foi criado constantes, você
    precis colocar os parametros na ordem que você definiu na
    função da pergunta 3.
    Dica, o primeiro é o nome
    Coloquei o nome da função como mostrarResultado como exemplo,
    lembrado que você tem que colocar o mesmo nome da função
    na pergunta 3.
  */
  mostrarResultado(nomeVal, n1, n2, n3, media);
});

/*
  Pergunta 13:
  Adicione o ouvinte de evento de CLIQUE no botão limpar.
  Complete o método e o tipo do evento:
  depois do ponto precisa ter o escutador de evento.
  dentro das aspas precisa ter o evento de .......
*/
btnLimpar.addEventListener("click", () => {
  /*
    Pergunta 14:
    Limpe o conteúdo da div de resultado:
  */
  resultado.innerHTML = "";
});