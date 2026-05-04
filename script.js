const todasPerguntas = [
  { pergunta: "O que é gestão da informação no cenário atual?",
    opcoes: ["Apenas armazenamento de dados",
             "Processo técnico isolado",
             "Processo técnico e ético de lidar com dados",
             "Uso exclusivo de tecnologia"],
    correta: 2 },

  { pergunta: "O que é transparência na gestão da informação?",
    opcoes: ["Esconder dados dos usuários",
             "Clareza sobre como e por que as informações serão usadas",
             "Criptografar todos os dados",
             "Compartilhar dados sem restrição"],
    correta: 1 },

  { pergunta: "Quais são os três pilares da gestão ética da informação?",
    opcoes: ["Dados, sistemas e pessoas",
             "Controle, lucro e gestão",
             "Segurança, tecnologia e lucro",
             "Transparência, ética e responsabilidade"],
    correta: 3 },

  { pergunta: "O que define a ética no uso da informação?",
    opcoes: ["Conjunto de normas técnicas de segurança",
             "Conjunto de princípios que define o que é certo ou errado no uso da informação",
             "Protocolo de criptografia de dados",
             "Regras impostas apenas por legislação"],
    correta: 1 },

  { pergunta: "O que é privacidade no contexto da gestão de dados?",
    opcoes: ["Compartilhar dados livremente",
             "Armazenamento público das informações",
             "Garantir que o titular saiba onde e como suas informações serão usadas",
             "Uso interno de dados sem controle"],
    correta: 2 },

  { pergunta: "O que pode ocorrer quando dados são vazados ou usados de forma indevida?",
    opcoes: ["Melhoria na reputação da organização",
             "Aumento na confiança dos usuários",
             "Danos irreversíveis às pessoas e à organização",
             "Redução dos custos operacionais"],
    correta: 2 },

  { pergunta: "Qual lei brasileira garante ao titular o direito de acessar, corrigir ou excluir seus dados?",
    opcoes: ["Lei de Crimes Cibernéticos",
             "Código Civil Brasileiro",
             "LGPD — Lei Geral de Proteção de Dados",
             "Lei de Responsabilidade Fiscal"],
    correta: 2 },

  { pergunta: "Políticas claras com linguagem simples são um exemplo de qual pilar?",
    opcoes: ["Responsabilidade",
             "Ética",
             "Transparência",
             "Segurança"],
    correta: 2 },

  { pergunta: "Por que a gestão da informação é considerada um imperativo ético?",
    opcoes: ["Porque melhora o marketing da empresa",
             "Porque envolve dados pessoais e decisões que impactam pessoas",
             "Porque é obrigatória apenas para grandes empresas",
             "Porque reduz custos de armazenamento"],
    correta: 1 },

  { pergunta: "O que é equidade algorítmica no contexto da ética em IA?",
    opcoes: ["Garantir que algoritmos processem dados com maior velocidade",
             "Combater vieses que possam gerar discriminação automatizada",
             "Equalizar o acesso à internet em regiões remotas",
             "Utilizar criptografia simétrica nos sistemas"],
    correta: 1 },

  { pergunta: "Qual é o papel da comunicação de incidentes na transparência?",
    opcoes: ["Esconder falhas para preservar a imagem institucional",
             "Notificar apenas as autoridades regulatórias",
             "Comunicar falhas como vazamentos, demonstrando honestidade sobre a gravidade",
             "Minimizar o impacto dos incidentes nas redes sociais"],
    correta: 2 },

  { pergunta: "A integridade dos dados está relacionada a qual prática?",
    opcoes: ["Permitir que qualquer usuário modifique os dados",
             "Evitar a manipulação ou distorção, mantendo os dados em seu estado original",
             "Fazer backups automáticos em nuvem",
             "Compartilhar dados entre organizações parceiras"],
    correta: 1 },

  { pergunta: "Qual das alternativas NÃO é um benefício da gestão ética da informação?",
    opcoes: ["Proteção dos direitos individuais",
             "Fortalecimento da reputação institucional",
             "Coleta indiscriminada de dados sem consentimento",
             "Melhora na tomada de decisões"],
    correta: 2 },

  { pergunta: "O que define a reputação e a sustentabilidade de uma organização atualmente?",
    opcoes: ["O volume de dados que consegue coletar",
             "A forma como coleta, processa e protege as informações",
             "A velocidade de processamento dos sistemas de TI",
             "O número de certificações de segurança obtidas"],
    correta: 1 },

  { pergunta: "Um gestor omite um vazamento de dados para proteger a imagem da empresa. Qual princípio é violado?",
    opcoes: ["Integridade dos dados",
             "Equidade algorítmica",
             "Transparência na comunicação de incidentes",
             "Privacidade e confidencialidade"],
    correta: 2 },
]

function embaralhar(array) {
  const copia = [...array]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = copia[i]
    copia[i] = copia[j]
    copia[j] = temp
  }
  return copia
}

function mostrarTela(id) {
  document.querySelectorAll('div[id^="tela-"]').forEach(function(div) {
    div.classList.remove('ativa')
  })
  document.getElementById(id).classList.add('ativa')
}

mostrarTela('tela-inicio')

document.getElementById('btn-comecar').addEventListener('click', function() {
  mostrarTela('tela-loading')
  gerarPerguntas()
})

function gerarPerguntas() {
  const embaralhadas = embaralhar(todasPerguntas)
  const selecionadas = embaralhadas.slice(0, 5)
  iniciarQuiz(selecionadas)
}

let perguntas = []
let atual = 0
let pontos = 0
let tentativas = 0

function iniciarQuiz(listaPerguntas) {
  perguntas = listaPerguntas
  atual = 0
  pontos = 0
  tentativas = 0
  mostrarPergunta()
  mostrarTela('tela-quiz')
}

function mostrarPergunta() {
  const q = perguntas[atual]

  document.getElementById('texto-pergunta').textContent = q.pergunta

  const container = document.getElementById('opcoes')
  container.innerHTML = ''

  q.opcoes.forEach(function(opcao, indice) {
    const btn = document.createElement('button')
    btn.textContent = opcao
    btn.addEventListener('click', function() {
      verificarResposta(indice)
    })
    container.appendChild(btn)
  })

  const pct = ((atual + 1) / perguntas.length) * 100
  document.getElementById('barra-progresso').style.width = pct + '%'
}

function verificarResposta(indiceSelecionado) {
  const q = perguntas[atual]
  const botoes = document.querySelectorAll('#opcoes button')

  botoes.forEach(function(btn) {
    btn.disabled = true
  })

  tentativas++

  if (indiceSelecionado === q.correta) {
    botoes[indiceSelecionado].style.background = 'green'
    pontos++
  } else {
    botoes[indiceSelecionado].style.background = 'red'
    botoes[q.correta].style.background = 'green'
  }

  document.getElementById('btn-proxima').style.display = 'block'
}

document.getElementById('btn-proxima').addEventListener('click', function() {
  atual++

  if (atual < perguntas.length) {
    mostrarPergunta()
    document.getElementById('btn-proxima').style.display = 'none'
  } else {
    mostrarResultado()
  }
})

function mostrarResultado() {
  const total = perguntas.length
  const erradas = tentativas - pontos
  const pct = Math.round((pontos / total) * 100)

  document.getElementById('res-total').textContent = total
  document.getElementById('res-tentativas').textContent = tentativas
  document.getElementById('res-corretas').textContent = pontos
  document.getElementById('res-erradas').textContent = erradas
  document.getElementById('res-pct').textContent = pct + '%'
  document.getElementById('res-pontuacao').textContent = pontos + '/' + total

  mostrarTela('tela-resultado')
}

document.getElementById('btn-reiniciar').addEventListener('click', function() {
  gerarPerguntas()
})