/* ==========================================================================
   SENAI MINAS GERAIS • CURSO TÉCNICO EM PROGRAMAÇÃO PARA INTERNET
   DESENVOLVIMENTO FRONT-END • AULA 24 (03/12/2026)
   LABORATÓRIO PRÁTICO: EVENTOS E MANIPULAÇÃO DE FORMULÁRIOS (4 BLOCOS)
   ========================================================================== */


/* ==========================================================================
   BLOCO 1: EVENTOS DE CLIQUE COM addEventListener('click', ...)
   ==========================================================================
   Atividade 1.1: Contador de Curtidas
   - Capture o botão #btn-curtir e o contador #contador-curtidas.
   - Crie uma variável mutável iniciando em 0 para guardar o total de curtidas.
   - Ao clicar no botão, some 1 ao total e atualize o texto de #contador-curtidas.

   Atividade 1.2: Mensagem Sob Demanda
   - Capture o botão #btn-saudacao e o parágrafo #texto-aviso.
   - Ao clicar no botão, exiba em #texto-aviso a mensagem:
     "Evento de clique capturado com sucesso!"
   ========================================================================== */

// Escreva o código do Bloco 1 abaixo:

//atividade 1.1
const botao = document.querySelector('#btn-curtir');

const contador = document.querySelector('#contador-curtidas');

let curtidas = 0;

botao.addEventListener('click', function () {
  curtidas++;
  contador.textContent = curtidas;
});

//atividade 1.2

const botaoSaudacao = document.querySelector('#btn-saudacao');

const paragrafo = document.querySelector('#texto-aviso');

botaoSaudacao.addEventListener('click', function () {

  paragrafo.textContent = ("Evento de clique capturado com sucesso!");

});



/* ==========================================================================
   BLOCO 2: EVENTOS DE DIGITAÇÃO (input) E event.target.value
   ==========================================================================
   Atividade 2.1: Espelho de Digitação em Tempo Real
   - Capture o campo #campo-bio e o elemento #preview-bio.
   - Adicione um ouvinte para o evento "input" no campo de texto.
   - A cada tecla digitada, atualize #preview-bio com o texto atual digitado
     (caso o campo fique vazio, volte a exibir "Nada digitado ainda...").

   Atividade 2.2: Contador de Caracteres ao Vivo
   - Capture o elemento #contador-caracteres.
   - Dentro do mesmo evento "input", atualize #contador-caracteres com a
     quantidade atual de caracteres digitados.
   ========================================================================== */

// Escreva o código do Bloco 2 abaixo:
//atividade 2.1

const campo = document.querySelector('#campo-bio');
const preview = document.querySelector('#preview-bio');
const caracteres = document.querySelector('#contador-caracteres')

campo.addEventListener('input', function (event) {

  const texto = event.target.value
  preview.textContent = campo.value || "Nada digitado ainda..."

  caracteres.textContent = texto.length

});

//atividade 2.2


/* ==========================================================================
   BLOCO 3: INTERCEPTANDO FORMULÁRIOS (submit & event.preventDefault)
   ==========================================================================
   Atividade 3.1: Bloqueando o Recarregamento da Página
   - Capture o formulário #form-inscricao, os inputs #input-nome e #input-email,
     e o container #mensagem-formulario.
   - Adicione um ouvinte para o evento "submit" no formulário.
   - Utilize event.preventDefault() para impedir que a página recarregue.

   Atividade 3.2: Captura de Valores e Confirmação
   - Leia os valores digitados em #input-nome e #input-email (use .trim() para
     remover espaços extras nas pontas).
   - Exiba em #mensagem-formulario a confirmação:
     "Inscrição confirmada para [nome] ([email])!"
   ========================================================================== */

// Escreva o código do Bloco 3 abaixo (você vai evoluí-lo no Bloco 4):

//atividade 3.1

const formulario = document.querySelector('#form-inscricao');
const inputNome = document.querySelector('#input-nome');
const inputEmail = document.querySelector('#input-email');
const mensagem = document.querySelector('#mensagem-formulario')

formulario.addEventListener('submit', function(event) {

  event.preventDefault();

      //atividade 3.2

  const nomeDigitado = inputNome.value.trim()
  const emailDigitado = inputEmail.value.trim()
  
  mensagem.textContent = `Inscrição confirmada para ${nomeDigitado} (${emailDigitado}) !`
});

/* ==========================================================================
   BLOCO 4: VALIDAÇÃO DE CAMPOS & LIMPEZA DO FORMULÁRIO
   ==========================================================================
   Atividade 4.1: Validação de Campos Obrigatórios
   - No mesmo ouvinte de "submit" do Bloco 3, antes de confirmar a inscrição:
     • Verifique se o nome está vazio OU se o e-mail está vazio OU se o e-mail
       não contém "@".
     • Se for inválido: exiba a mensagem de erro "Preencha nome e um e-mail válido!",
       aplique a classe "msg-erro" (removendo "msg-sucesso") e interrompa com return.

   Atividade 4.2: Feedback de Sucesso e Reset Automático
   - Quando os dados forem válidos:
     • Aplique a classe "msg-sucesso" (removendo "msg-erro") em #mensagem-formulario.
     • Limpe os campos do formulário automaticamente usando form.reset().
   ========================================================================== */


  formulario.addEventListener('submit', function(event) {

  event.preventDefault();

      //atividade 3.2

  const nomeDigitado = inputNome.value.trim()
  const emailDigitado = inputEmail.value.trim()

  if (emailDigitado == '' || nomeDigitado == '' || !emailDigitado.includes('@')) {
    mensagem.textContent = 'Preencha nome e um e-mail válido!';
    mensagem.classList.add('msg-erro');
    mensagem.classList.remove("msg-sucesso")
    return;
}
mensagem.textContent = "inscrição confirmada com sucesso!"
mensagem.classList.add('msg-sucesso');
mensagem.classList.remove("msg-erro")

formulario.reset()

});