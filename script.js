// ─────────────────────────────────────────
// BANCO DE PERGUNTAS
// Array de objetos — cada objeto é uma pergunta
// com suas opções e o índice da resposta correta
// ─────────────────────────────────────────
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


// ─────────────────────────────────────────
// VARIÁVEIS DE ESTADO
// Guardam as informações do quiz enquanto ele roda
// ─────────────────────────────────────────
let perguntas = []   // lista das perguntas sorteadas para a rodada atual
let atual = 0        // índice da pergunta que está sendo exibida agora
let pontos = 0       // quantidade de acertos
let tentativas = 0   // quantidade de perguntas respondidas


// ─────────────────────────────────────────
// EMBARALHAR
// Algoritmo Fisher-Yates — percorre o array
// de trás pra frente e troca cada elemento
// com outro em posição aleatória
// ─────────────────────────────────────────
function embaralhar(array) {
  const copia = [...array] // cria uma cópia para não alterar o original
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)) // sorteia índice entre 0 e i
    const temp = copia[i]  // guarda o valor atual
    copia[i] = copia[j]    // troca
    copia[j] = temp        // finaliza a troca
  }
  return copia
}


// ─────────────────────────────────────────
// MOSTRAR TELA
// Remove a classe "ativa" de todas as telas
// e adiciona só na tela escolhida
// O CSS esconde tudo que não tem "ativa"
// ─────────────────────────────────────────
function mostrarTela(id) {
  document.querySelectorAll('div[id^="tela-"]').forEach(function(div) {
    div.classList.remove('ativa')
  })
  document.getElementById(id).classList.add('ativa')
}

// Exibe a tela inicial assim que a página carrega
mostrarTela('tela-inicio')


// ─────────────────────────────────────────
// BOTÃO COMEÇAR
// Quando clicado, mostra a tela de loading
// e chama a função que prepara as perguntas
// ─────────────────────────────────────────
document.getElementById('btn-comecar').addEventListener('click', function() {
  mostrarTela('tela-loading')
  gerarPerguntas()
})


// ─────────────────────────────────────────
// GERAR PERGUNTAS
// Embaralha todas as perguntas e pega as
// primeiras 5 — resultado diferente a cada rodada
// ─────────────────────────────────────────
function gerarPerguntas() {
  const embaralhadas = embaralhar(todasPerguntas)
  const selecionadas = embaralhadas.slice(0, 5) // pega só as 5 primeiras
  iniciarQuiz(selecionadas)
}


// ─────────────────────────────────────────
// INICIAR QUIZ
// Recebe a lista de perguntas sorteadas,
// zera o estado e exibe a primeira pergunta
// ─────────────────────────────────────────
function iniciarQuiz(listaPerguntas) {
  perguntas = listaPerguntas
  atual = 0
  pontos = 0
  tentativas = 0
  mostrarPergunta()
  mostrarTela('tela-quiz')
}


// ─────────────────────────────────────────
// MOSTRAR PERGUNTA
// Pega a pergunta atual pelo índice,
// coloca o texto na tela e cria um botão
// dinamicamente para cada opção
// ─────────────────────────────────────────
function mostrarPergunta() {
  const q = perguntas[atual]

  // Atualiza o texto da pergunta
  document.getElementById('texto-pergunta').textContent = q.pergunta

  // Limpa os botões da pergunta anterior
  const container = document.getElementById('opcoes')
  container.innerHTML = ''

  // Cria um botão para cada opção
  q.opcoes.forEach(function(opcao, indice) {
    const btn = document.createElement('button')
    btn.textContent = opcao
    btn.addEventListener('click', function() {
      verificarResposta(indice) // passa o índice clicado
    })
    container.appendChild(btn)
  })

  // Atualiza a barra de progresso
  // (atual + 1) porque "atual" começa em 0
  const pct = ((atual + 1) / perguntas.length) * 100
  document.getElementById('barra-progresso').style.width = pct + '%'
}


// ─────────────────────────────────────────
// VERIFICAR RESPOSTA
// Compara o índice clicado com o índice
// correto, pinta os botões e atualiza pontos
// ─────────────────────────────────────────
function verificarResposta(indiceSelecionado) {
  const q = perguntas[atual]
  const botoes = document.querySelectorAll('#opcoes button')

  // Desabilita todos os botões para não permitir nova resposta
  botoes.forEach(function(btn) {
    btn.disabled = true
  })

  tentativas++ // conta mais uma resposta dada

  if (indiceSelecionado === q.correta) {
    // Acertou — pinta de verde
    botoes[indiceSelecionado].style.background = 'green'
    pontos++
  } else {
    // Errou — pinta o clicado de vermelho e mostra o certo em verde
    botoes[indiceSelecionado].style.background = 'red'
    botoes[q.correta].style.background = 'green'
  }

  // Exibe o botão de próxima pergunta
  document.getElementById('btn-proxima').style.display = 'block'
}


// ─────────────────────────────────────────
// BOTÃO PRÓXIMA
// Avança para a próxima pergunta ou
// vai para o resultado se acabaram
// ─────────────────────────────────────────
document.getElementById('btn-proxima').addEventListener('click', function() {
  atual++ // avança o índice

  if (atual < perguntas.length) {
    // Ainda tem perguntas — mostra a próxima
    mostrarPergunta()
    document.getElementById('btn-proxima').style.display = 'none'
  } else {
    // Acabaram as perguntas — mostra o resultado
    mostrarResultado()
  }
})


// ─────────────────────────────────────────
// MOSTRAR RESULTADO
// Calcula as estatísticas e preenche
// cada célula da tabela de resultado
// ─────────────────────────────────────────
function mostrarResultado() {
  const total = perguntas.length
  const erradas = tentativas - pontos
  const pct = Math.round((pontos / total) * 100) // arredonda para número inteiro

  document.getElementById('res-total').textContent = total
  document.getElementById('res-tentativas').textContent = tentativas
  document.getElementById('res-corretas').textContent = pontos
  document.getElementById('res-erradas').textContent = erradas
  document.getElementById('res-pct').textContent = pct + '%'
  document.getElementById('res-pontuacao').textContent = pontos + '/' + total

  mostrarTela('tela-resultado')
}


// ─────────────────────────────────────────
// BOTÃO TENTE DE NOVO
// Gera uma nova rodada com perguntas
// embaralhadas sem voltar pra tela inicial
// ─────────────────────────────────────────
document.getElementById('btn-reiniciar').addEventListener('click', function() {
  gerarPerguntas()
})
