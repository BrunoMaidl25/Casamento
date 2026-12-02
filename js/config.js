/* ============================================================
   CONFIGURAÇÃO DO SITE — edite só este arquivo
   ============================================================ */
window.CASAMENTO = {

  noiva: "Bianca",
  noivo: "Bruno",

  // Data e hora da cerimônia (horário de Brasília, -03:00)
  data: "2027-02-20T11:00:00-03:00",
  // Término estimado, usado só no "Salvar na agenda"
  termino: "2027-02-20T17:00:00-03:00",

  local: {
    nome: "Chácara da Família",
    endereco: "Rua Rio Itaqui, 23",
    cidade: "Campo Largo/PR",
    // O que o Google Maps e o Waze vão buscar.
    // Se o pino cair no lugar errado, troque por coordenadas, ex.: "-25.4590,-49.5280"
    busca: "Rua Rio Itaqui, 23, Campo Largo - PR"
  },

  /* ---------- CONFIRMAÇÃO DE PRESENÇA (WhatsApp) ----------
     Número com DDI + DDD, só dígitos. Ex.: "5541999998888"   */
  whatsapp: "5541995816505",
  // Opcional: prazo para confirmar. Ex.: "20 de janeiro". Deixe "" para não mostrar.
  confirmarAte: "",

  /* ---------- PLANILHA GOOGLE (confirmações automáticas) ----------
     Endereço do "App da Web" do Apps Script (termina em /exec).
     Com ele preenchido, a lista de convidados fica guardada só na
     planilha e cada confirmação entra nela sozinha.
     Passo a passo em planilha/LEIA-ME.md                              */
  planilha: "",

  /* ---------- LISTA DE CONVIDADOS ----------
     Carregada quando o convidado começa a digitar o nome.
     Cada linha é um convite: quem está na mesma linha pode confirmar
     pelos outros. "acompanhantes: 1" permite levar alguém sem nome definido.
     "mesa" é só para organização (o site não mostra).
     Obs.: se "planilha" for preenchido, o site passa a usar a lista da planilha. */
  convidados: [
    { nomes: ["Edneide Souza Cruz"], mesa: 1 },
    { nomes: ["Júlio Nogueira"], mesa: 1 },
    { nomes: ["Gedeval Oliveira", "Izabele Oliveira"], mesa: 2 },
    { nomes: ["Nikolas Alves", "Izabelle Oliveira"], mesa: 2 },
    { nomes: ["Tatiane Nogueira"], mesa: 3 },
    { nomes: ["Camila Assis", "Odenir Pomponet"], mesa: 3 },
    { nomes: ["Luzia Nogueira"] },
    { nomes: ["Luiz Assis Pomponet"], mesa: 2 },
    { nomes: ["Alex Nogueira", "Ceia Carneiro Alegri"], mesa: 3 },
    { nomes: ["Wezio Oliveira"], mesa: 3 },
    { nomes: ["Alecia Sampaio"], mesa: 3 },
    { nomes: ["Jucelia Maidl"], mesa: 1 },
    { nomes: ["Adir Antônio Fagundes"], mesa: 1 },
    { nomes: ["Evaristo"], mesa: 1 },
    { nomes: ["Claudenilson Maidl"], mesa: 1 },
    { nomes: ["Cristiane Moreira", "Júlio César Costa"], mesa: 4 },
    { nomes: ["Camily Moreira Costa", "Miguel"], mesa: 4 },
    { nomes: ["Pietro Moreira"], mesa: 4 },
    { nomes: ["Benedito Pinto"], mesa: 4 },
    { nomes: ["Mara Moreira", "Miguel Moreira", "Fábio dos Santos"], mesa: 5 },
    { nomes: ["Matheus Moreira"], mesa: 5 },
    { nomes: ["Nagila"], mesa: 5 },
    { nomes: ["Luciane Moreira"], mesa: 4 },
    { nomes: ["Ney"], mesa: 4 },
    { nomes: ["Gabriel Moreira"], mesa: 4 },
    { nomes: ["André Moreira"], mesa: 4 },
    { nomes: ["Cláudio Moreira"], mesa: 6 },
    { nomes: ["Vanda Moreira"], mesa: 6 },
    { nomes: ["Joselita Nogueira"] },
    { nomes: ["Paulo Moreira"], mesa: 6 },
    { nomes: ["Glaucia", "Maisa (bebê)"], mesa: 6 },
    { nomes: ["Júlia Moreira"], mesa: 6 },
    { nomes: ["Adriana Moreira"], mesa: 6 },
    { nomes: ["Silvio"], mesa: 6 },
    { nomes: ["Eduardo Moreira"], mesa: 5 },
    { nomes: ["Adriele Moreira", "William"], mesa: 5 },
    { nomes: ["Alice"], mesa: 5 },
    { nomes: ["Eduardo", "Erica"], mesa: 7 },
    { nomes: ["Thiago", "Tayná", "Josué"], mesa: 7 },
    { nomes: ["Carlos Nunes"] },
    { nomes: ["Antônia Pomponet"] },
    { nomes: ["Luana Caccia"], mesa: 7 },
    { nomes: ["Ketlen Beatriz", "William"], mesa: 9 },
    { nomes: ["Maria Souza"], mesa: 1 },
    { nomes: ["Andresa Santos"] },
    { nomes: ["Thiago Santos"] },
    { nomes: ["Arlindide"], mesa: 2 },
    { nomes: ["Henrique"], mesa: 2 },
    { nomes: ["Ana Carla"], mesa: 2 },
    { nomes: ["Ana Carolayne"], mesa: 2 },
    { nomes: ["Cleiton Barbosa"] },
    { nomes: ["Cleide Silva"] },
    { nomes: ["Breno Silva"] },
    { nomes: ["Marilise Moura"] },
    { nomes: ["Leoncio Moura"], mesa: 8 },
    { nomes: ["Maria Moura"], mesa: 8 },
    { nomes: ["Laura Inês"], mesa: 9 },
    { nomes: ["Gabriel Valomi"], mesa: 9 },
    { nomes: ["Nicolli Thomé"], mesa: 9 },
    { nomes: ["Nicolas Queiroz"], mesa: 9 },
    { nomes: ["Bruno Rodrigo Nowotny"], mesa: 9 },
    { nomes: ["Richard Pereira"], mesa: 9 },
    { nomes: ["Micaela Nowotny"] },
    { nomes: ["Max Molgan Pessato"] },
    { nomes: ["Vinicius Silvestrini"] },
    { nomes: ["Wesley Silveira"] },
    { nomes: ["Priscila Motta"] },
    { nomes: ["Ezequiel Motta"] },
    { nomes: ["Samy Motta"] },
    { nomes: ["Cristiane Santi", "Almir Santi", "Eduarda Santi", "Bruna Santi", "Viviane de Oliveira Machado", "Rafaela Kiczevi dos Santos"] },
    { nomes: ["José Hilton Galdino"] },
    { nomes: ["Leonice Galdino"] },
    { nomes: ["Ana Beatriz Oliveira"] },
    { nomes: ["Letícia Oliveira"] },
    { nomes: ["Cláudio Oliveira"] },
    { nomes: ["Lucia Oliveira"] },
    { nomes: ["Dulceia Alegri"] },
    { nomes: ["Jennifer Alves"] }
  ],

  /* ---------- PIX ----------
     Preencha "chave" e o site gera, para cada presente, um QR Code
     e um "Pix copia e cola" já com o valor certo.

     Formatos da chave:
       Celular:   "+5541999998888"   (com +55)
       CPF:       "12345678900"      (só números)
       E-mail:    "nome@email.com"
       Aleatória: "123e4567-e89b-12d3-a456-426614174000"
     Dica: use uma chave aleatória — o site fica público no GitHub.

     Se preferir usar só o QR Code que você gerou no app do banco,
     deixe "chave" vazia e salve a imagem em img/pix-qrcode.png.     */
  pix: {
    chave: "09416839906",
    tipoChave: "CPF",       // só para exibir no site
    titular: "Bianca Ketlly Cruz Oliveira", // nome completo exibido no site
    nome: "Bianca Ketlly C Oliveira", // nome dentro do código Pix (até 25 letras, sem acento)
    cidade: "Curitiba",     // cidade do recebedor (até 15 letras, sem acento)
    imagemQr: "img/pix-qrcode.png", // usado só quando "chave" estiver vazia
    copiaECola: ""          // opcional, idem: o código copia e cola do seu banco
  },

  /* ---------- LISTA DE PRESENTES ----------
     Edite, remova ou adicione à vontade. "valor" em reais.
     "icone" escolhe o desenho ao lado do nome. Opções:
       pratos, talheres, copos, panelas, airfryer, liquidificador,
       microondas, sanduicheira, utensilios, vaso, tapete, cama,
       toalhas, cesto, geladeira, lavadora, pressao, ferro, arroz,
       espelho, aspirador, presente
     Sem "icone", aparece o desenho de presente.                    */
  presentes: [
    { nome: "Jogo de pratos",                valor: 150,  icone: "pratos" },
    { nome: "Faqueiro completo",             valor: 180,  icone: "talheres" },
    { nome: "Jogo de copos",                 valor: 80,   icone: "copos" },
    { nome: "Jogo de panelas",               valor: 300,  icone: "panelas" },
    { nome: "Air fryer",                     valor: 250,  icone: "airfryer" },
    { nome: "Liquidificador",                valor: 150,  icone: "liquidificador" },
    { nome: "Micro-ondas",                   valor: 500,  icone: "microondas" },
    { nome: "Sanduicheira",                  valor: 120,  icone: "sanduicheira" },
    { nome: "Kit de utensílios de cozinha",  valor: 80,   icone: "utensilios" },
    { nome: "Vaso decorativo",               valor: 100,  icone: "vaso" },
    { nome: "Tapete para a sala",            valor: 200,  icone: "tapete" },
    { nome: "Jogo de cama",                  valor: 150,  icone: "cama" },
    { nome: "Jogo de toalhas",               valor: 100,  icone: "toalhas" },
    { nome: "Cesto de roupas",               valor: 80,   icone: "cesto" },
    { nome: "Geladeira",                     valor: 1000, icone: "geladeira" },
    { nome: "Máquina de lavar",              valor: 900,  icone: "lavadora" },
    { nome: "Panela de pressão elétrica",    valor: 250,  icone: "pressao" },
    { nome: "Ferro de passar",               valor: 100,  icone: "ferro" },
    { nome: "Panela elétrica de arroz",      valor: 180,  icone: "arroz" },
    { nome: "Espelho decorativo",            valor: 180,  icone: "espelho" },
    { nome: "Aspirador de pó",               valor: 450,  icone: "aspirador" }
  ],

  /* ---------- NOSSA HISTÓRIA (galeria) ---------- */
  fotos: [
    { arquivo: "img/foto-1.jpg", legenda: "Nós dois" },
    { arquivo: "img/foto-2.jpg", legenda: "Lado a lado" },
    { arquivo: "img/foto-3.jpg", legenda: "O pedido" },
    { arquivo: "img/foto-4.jpg", legenda: "Ela disse sim" },
    { arquivo: "img/foto-5.jpg", legenda: "Noiva!" },
    { arquivo: "img/noivos.jpg", legenda: "Rumo ao altar" }
  ],

  /* ---------- MÚSICA (opcional) ----------
     Coloque um .mp3 na pasta e informe o caminho, ex.: "musica.mp3".
     Ela começa a tocar quando o convidado abre o envelope.        */
  // "Canon in D Major" — Kevin MacLeod (incompetech.com), licença CC BY 4.0
  // (o crédito aparece no rodapé, como a licença pede)
  musica: "audio/musica.mp3"
};
