/* ==========================================================================
   L4K — CONFIGURAÇÃO CENTRAL (protótipo demonstrativo, não oficial)
   Tudo o que o proprietário precisa confirmar fica neste arquivo.
   ========================================================================== */
window.L4K = {
  /* >>> NÚMERO DO WHATSAPP — ALTERE SOMENTE AQUI <<<
     Formato: 55 + DDD + número, sem espaços, parênteses ou traços.
     O valor abaixo é FICTÍCIO (demonstração). */
  whatsapp: "5587999999999",

  messages: {
    general: "Olá! Conheci a L4K pelo site e gostaria de mais informações sobre os serviços.",
    service: (nome) => `Olá! Tenho interesse no serviço de ${nome} e gostaria de solicitar um orçamento.`
  },

  /* Use null enquanto o dado oficial não for confirmado. */
  contact: {
    address: null,
    hours: null,
    mapEmbedUrl: null // URL de incorporação do Google Maps, quando o endereço for confirmado
  },

  /* Serviços DEMONSTRATIVOS — confirmar com o proprietário. Sem preços.
     Para trocar uma foto, salve o arquivo em assets/img/services/ com o nome indicado. */
  services: [
    { nome: "Lavagem detalhada",        img: "assets/img/services/lavagem.jpg",       texto: "Limpeza criteriosa de carroceria, rodas e acabamentos, com atenção a cada detalhe." },
    { nome: "Polimento técnico",        img: "assets/img/services/polimento.jpg",     texto: "Tratamento da pintura para recuperar o brilho e a uniformidade da superfície." },
    { nome: "Vitrificação automotiva",  img: "assets/img/services/vitrificacao.jpg",  texto: "Camada de proteção aplicada sobre a pintura para realçar o brilho e facilitar a limpeza." },
    { nome: "Higienização interna",     img: "assets/img/services/higienizacao.jpg",  texto: "Limpeza de bancos, carpetes, painéis e demais superfícies do interior do veículo." },
    { nome: "Revitalização de pintura", img: "assets/img/services/revitalizacao.jpg", texto: "Cuidado voltado a devolver viço e aspecto de bem cuidado à pintura." },
    { nome: "Proteção de pintura",      img: "assets/img/services/protecao.jpg",      texto: "Soluções de proteção para preservar a aparência da pintura no dia a dia." }
  ],

  /* Fotografias do perfil da L4K no Instagram (fornecidas pelo responsável do projeto).
     Uso a confirmar com o proprietário antes de qualquer publicação.
     Para incluir mais fotos: salve em assets/img/fotos/ e adicione uma linha abaixo. */
  gallery: [
    { img: "assets/img/fotos/moto-preta-estudio.jpg",       alt: "Motocicleta preta com detalhes dourados em ambiente interno escuro", pos: "50% 60%" },
    { img: "assets/img/fotos/bmw-sedan-preto.jpg",          alt: "Sedã BMW preto estacionado na rua", pos: "50% 75%" },
    { img: "assets/img/fotos/porsche-suv-preto.jpg",        alt: "SUV Porsche preto com rodas escuras, estacionado na rua", pos: "50% 75%" },
    { img: "assets/img/fotos/range-rover-preto-frente.jpg", alt: "Range Rover preto, vista frontal, sob céu azul", pos: "50% 65%" }
  ]
};
