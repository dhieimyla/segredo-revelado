
const steps = [
  {
    icon: "👀",
    tag: "PRECISO DA SUA ATENÇÃO",
    title: "Eu preciso te contar uma coisa...",
    description: "E não é qualquer coisa, viu? Mas antes, preciso saber se tu é uma pessoa curiosa.",
    note: "Responde com sinceridade. Estou de olho.",
    buttons: [
      { text: "Sou curiosa mesmo KKKK", response: "Eu sabia! Nem sabe do que se trata e já quer saber. 😂" },
      { text: "Depende do assunto", response: "Aham, sei... Aposto que já está querendo descobrir." }
    ]
  },
  {
    icon: "🤨",
    tag: "PRIMEIRA PERGUNTA",
    title: "Tu promete não espalhar?",
    description: "Porque o que eu vou te contar exige discrição. Não quero saber de fofoca depois.",
    note: "Confio em você. Ou pelo menos estou tentando.",
    buttons: [
      { text: "Prometo, pode falar", response: "Que confiança! Gostei de ver. 😂" },
      { text: "Não prometo nada KKKK", response: "Pelo menos é sincera. Já estou arrependida de confiar." }
    ]
  },
  {
    icon: "🧐",
    tag: "VAMOS TESTAR",
    title: "Agora me diz uma coisa...",
    description: "Tu já criou alguma teoria sobre o que eu quero contar?",
    note: "Pode admitir, não vou julgar.",
    buttons: [
      { text: "Já pensei em umas 15 coisas", response: "QUINZE? KKKKKKK tua cabeça está trabalhando mais que deveria." },
      { text: "Ainda não faço ideia", response: "Então continua assim, porque a surpresa pode ser grande. Ou não. 👀" }
    ]
  },
  {
    icon: "🤭",
    tag: "CONFISSÃO",
    title: "Vou te fazer outra pergunta...",
    description: "Tu é do tipo que vê uma mensagem escrito 'preciso falar contigo' e já fica preocupada?",
    note: "Seja honesta!",
    buttons: [
      { text: "SIM, EU ODEIO ISSO", response: "KKKKKKKK então imagina estar aqui agora." },
      { text: "Sou tranquila", response: "A pessoa mais tranquila do mundo... clicando em tudo para descobrir." }
    ]
  },
  {
    icon: "📢",
    tag: "ATENÇÃO REDOBRADA",
    title: "Não quero te assustar...",
    description: "Mas essa informação pode mudar completamente a forma como tu me enxerga.",
    note: "Respira. É só uma conversa.",
    buttons: [
      { text: "Agora fiquei preocupada", response: "KKKKKKKK calma, criatura! Ainda nem comecei." },
      { text: "FALA LOGO, MULHER", response: "Olha a pressão psicológica que estou sofrendo." }
    ]
  },
  {
    icon: "🧠",
    tag: "ANÁLISE DE CURIOSIDADE",
    title: "Vamos fazer um teste rápido.",
    description: "Se eu disser que ainda faltam algumas etapas, tu vai continuar ou vai desistir?",
    note: "Sua resposta será analisada.",
    buttons: [
      { text: "Vou até o final", response: "Agora já era. Tu está oficialmente envolvida nessa história." },
      { text: "Não tenho paciência", response: "Mas olha só quem está aqui ainda... KKKKK." }
    ]
  },
  {
    icon: "👁️",
    tag: "ESTOU OBSERVANDO",
    title: "Olha a tua ansiedade...",
    description: "Aposto que tu está olhando para a tela esperando que apareça logo o que eu tenho para dizer.",
    note: "Não adianta negar.",
    buttons: [
      { text: "Pior que estou KKKK", response: "EU SABIA! KKKKKKK não consegue disfarçar." },
      { text: "Nem estou", response: "Mentira detectada com sucesso. 🤡" }
    ]
  },
  {
    icon: "🤡",
    tag: "UM PEQUENO AVISO",
    title: "Tenho uma notícia...",
    description: "Tu está investindo tempo, energia e curiosidade nessa história.",
    note: "E eu estou achando isso muito engraçado.",
    buttons: [
      { text: "Não acredito que estou aqui", response: "Acredita sim. E o pior é que vai continuar." },
      { text: "Vale a pena descobrir", response: "Essa confiança toda vai ser testada daqui a pouco." }
    ]
  },
  {
    icon: "🔎",
    tag: "INVESTIGAÇÃO",
    title: "Só mais uma coisinha...",
    description: "Se tu pudesse escolher, preferia receber uma notícia boa, uma fofoca ou uma revelação inesperada?",
    note: "Escolhe com cuidado.",
    buttons: [
      { text: "Uma fofoca, obviamente", response: "Fofoqueira assumida. Pelo menos não esconde." },
      { text: "Uma revelação inesperada", response: "Gosta de emoção, né? Então segura." },
      { text: "Uma notícia boa", response: "Tomara que tua expectativa esteja preparada." }
    ]
  },
  {
    icon: "📡",
    tag: "PROCESSANDO",
    title: "Estou organizando as informações...",
    description: "O sistema está verificando se tu merece receber essa revelação.",
    note: "Não feche a página!",
    loading: true
  },
  {
    icon: "😶",
    tag: "QUASE LÁ",
    title: "Acho que chegou a hora...",
    description: "Depois de pensar bastante, decidi que tu está preparada para saber.",
    note: "Ou talvez não. Ainda estou decidindo.",
    buttons: [
      { text: "FINALMENTE!", response: "KKKKKKKK a empolgação está bonita de ver." },
      { text: "Estou esperando há séculos", response: "Exagerada! Mas admito que estou enrolando." }
    ]
  },
  {
    icon: "🚨",
    tag: "ÚLTIMO AVISO",
    title: "Tem certeza que quer continuar?",
    description: "Depois que descobrir, não tem como voltar atrás. Essa informação ficará para sempre na sua memória.",
    note: "Não diga que não avisei.",
    buttons: [
      { text: "TENHO CERTEZA", response: "Coragem. Gosto de pessoas decididas." },
      { text: "Agora fiquei com medo", response: "KKKKKKKK tarde demais para desistir." }
    ]
  },
  {
    icon: "⏳",
    tag: "CONTAGEM REGRESSIVA",
    title: "Chegou o grande momento!",
    description: "Respira fundo. A revelação está quase chegando.",
    note: "Aguenta só mais um pouquinho.",
    countdown: true
  },
  {
    icon: "💀",
    tag: "A GRANDE REVELAÇÃO",
    title: "TU CAIU NA PEGADINHA!",
    description: "KKKKKKKKKKKKKK. Tu passou por tudo isso, criou teorias, respondeu perguntas e ficou curiosa...",
    note: "E não tinha absolutamente NADA para descobrir. Parabéns! 🤡",
    buttons: [
      { text: "EU NÃO ACREDITO KKKKK", response: "Acredita sim! E ainda tem mais uma coisa..." },
      { text: "MAYA, VAI SE FERRAR", response: "KKKKKKKKKKKK calma, ainda não terminei!" }
    ]
  },
  {
    icon: "🖤🤍",
    tag: "AGORA SIM, A VERDADE",
    title: "Uma última informação importante:",
    description: "Como uma boa corinthiana que sou, não poderia encerrar essa experiência sem compartilhar uma verdade absoluta com você:",
    note: "Obrigada pela atenção. Vai, Corinthians!",
    final: true
  }
];

// ELEMENTOS DO HTML

const stepLabel = document.getElementById("stepLabel");
const stepNumber = document.getElementById("stepNumber");
const progressFill = document.getElementById("progressFill");
const mainCard = document.getElementById("mainCard");
const mainIcon = document.getElementById("mainIcon");
const tag = document.getElementById("tag");
const title = document.getElementById("title");
const description = document.getElementById("description");
const extraMessage = document.getElementById("extraMessage");
const buttons = document.getElementById("buttons");
const smallNote = document.getElementById("smallNote");

const loadingBox = document.getElementById("loadingBox");
const loadingText = document.getElementById("loadingText");
const loadingFill = document.getElementById("loadingFill");
const loadingPercent = document.getElementById("loadingPercent");

const countdownBox = document.getElementById("countdownBox");
const countdownNumber = document.getElementById("countdownNumber");
const countdownText = document.getElementById("countdownText");

// CONFIGURAÇÕES

const whatsappNumber = "5599985289172";

const whatsappMessage =
  "MAYA, EU PASSEI POR TUDO AQUILO PRA ISSO??? KKKKKKK";

let currentStep = 0;
let isBusy = false;
let timerInterval = null;
let timeoutId = null;

// CONTROLE DOS TEMPORIZADORES

function clearTimers() {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  if (timeoutId !== null) {
    clearTimeout(timeoutId);
    timeoutId = null;
  }
}

// ATUALIZA A BARRA DE PROGRESSO

function updateProgress() {
  const percentage = ((currentStep + 1) / steps.length) * 100;

  progressFill.style.width = `${percentage}%`;

  stepNumber.textContent =
    `${String(currentStep + 1).padStart(2, "0")} / ${steps.length}`;
}

// LIMPA OS ELEMENTOS DA TELA

function resetVisuals() {
  extraMessage.classList.remove("show");
  extraMessage.textContent = "";

  buttons.innerHTML = "";

  loadingBox.classList.add("hidden");
  countdownBox.classList.add("hidden");

  loadingFill.style.width = "0%";
  loadingPercent.textContent = "0%";
}

// MOSTRA A RESPOSTA ESCOLHIDA

function showResponse(message) {
  if (isBusy) return;

  isBusy = true;

  buttons.innerHTML = "";

  extraMessage.textContent = message;
  extraMessage.classList.add("show");

  timeoutId = setTimeout(() => {
    timeoutId = null;

    currentStep++;
    renderStep();
  }, 1200);
}

// CRIA OS BOTÕES

function createButton(text, onClick, secondary = false) {
  const button = document.createElement("button");

  button.className = secondary ? "btn secondary" : "btn";
  button.textContent = text;
  button.type = "button";

  button.addEventListener("click", onClick);

  buttons.appendChild(button);
}

// MOSTRA CADA ETAPA

function renderStep() {
  clearTimers();

  isBusy = false;

  resetVisuals();

  const step = steps[currentStep];

  if (!step) return;

  updateProgress();

  stepLabel.textContent = step.tag;
  mainIcon.textContent = step.icon;
  tag.textContent = step.tag;
  title.textContent = step.title;
  description.textContent = step.description;
  smallNote.textContent = step.note || "";

  mainCard.style.animation = "none";
  void mainCard.offsetWidth;
  mainCard.style.animation = "appear 0.35s ease";

  if (step.loading) {
    runLoading();
    return;
  }

  if (step.countdown) {
    runCountdown();
    return;
  }

  if (step.final) {
    renderFinal();
    return;
  }

  step.buttons.forEach((item, index) => {
    createButton(
      item.text,
      () => showResponse(item.response),
      index > 0
    );
  });
}

// ANIMAÇÃO DE CARREGAMENTO

function runLoading() {
  loadingBox.classList.remove("hidden");

  let progress = 0;

  const messages = [
    "Analisando sua curiosidade...",
    "Verificando seu nível de fofoca...",
    "Consultando os arquivos secretos...",
    "Calculando o tamanho da sua ansiedade...",
    "Finalizando o relatório..."
  ];

  let messageIndex = 0;

  loadingText.textContent = messages[0];

  timerInterval = setInterval(() => {
    progress += 2;

    loadingFill.style.width = `${progress}%`;
    loadingPercent.textContent = `${progress}%`;

    if (progress % 20 === 0 && messageIndex < messages.length - 1) {
      messageIndex++;
      loadingText.textContent = messages[messageIndex];
    }

    if (progress >= 100) {
      clearInterval(timerInterval);
      timerInterval = null;

      timeoutId = setTimeout(() => {
        timeoutId = null;
        currentStep++;
        renderStep();
      }, 500);
    }
  }, 65);
}

// CONTAGEM REGRESSIVA

function runCountdown() {
  countdownBox.classList.remove("hidden");

  let seconds = 5;

  countdownNumber.textContent = seconds;
  countdownText.textContent = "Prepare-se para a revelação...";

  timerInterval = setInterval(() => {
    seconds--;

    if (seconds > 0) {
      countdownNumber.textContent = seconds;
      return;
    }

    clearInterval(timerInterval);
    timerInterval = null;

    countdownNumber.textContent = "🎉";
    countdownText.textContent = "A revelação está pronta!";

    createButton("AGORA SIM, PODE FALAR!", () => {
      currentStep++;
      renderStep();
    });
  }, 1000);
}

// TELA FINAL

function renderFinal() {
  const finalBox = document.createElement("div");

  finalBox.className = "corinthians";

  finalBox.innerHTML = `
    <strong>O PALMEIRAS NÃO TEM MUNDIAL!</strong> 🏆
    <br><br>
    Vai, Corinthians! 🖤🤍
  `;

  buttons.appendChild(finalBox);

  // BOTÃO DO WHATSAPP

  const whatsappButton = document.createElement("a");

  whatsappButton.className = "btn";
  whatsappButton.textContent = "QUERO RECLAMAR COM A MAYA 😂";

  whatsappButton.href =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  whatsappButton.target = "_blank";
  whatsappButton.rel = "noopener noreferrer";

  whatsappButton.style.textDecoration = "none";
  whatsappButton.style.display = "block";
  whatsappButton.style.textAlign = "center";

  buttons.appendChild(whatsappButton);

  // BOTÃO DE RESPOSTA

  createButton(
    "VAI SE FERRAR, MAYA KKKKK",
    () => {
      extraMessage.textContent =
        "KKKKKKKKKK sabia que tu ia ficar revoltada. Obrigada por participar dessa enrolação histórica. 🖤🤍";

      extraMessage.classList.add("show");

      buttons.innerHTML = "";

      createButton(
        "RECOMEÇAR ESSA PALHAÇADA",
        () => {
          currentStep = 0;
          renderStep();
        },
        true
      );
    },
    true
  );
}

// INICIA O SITE

renderStep();
