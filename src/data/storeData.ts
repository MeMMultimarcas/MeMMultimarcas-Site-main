export const STORE_INFO = {
  name: 'MeM Multimarcas',
  subtitle: 'Moda Masculina Multimarcas',
  siteUrl: 'https://memcompany.com.br',
  domain: 'memcompany.com.br',
  cityRegion: 'Itaipava, Itapemirim - ES',
  streetAddress: 'Av. Itapemirim, 429',
  fullAddress: 'Av. Itapemirim, 429 - Itaipava, Itapemirim - ES, 29338-000',
  neighborhood: 'Itaipava',
  city: 'Itapemirim',
  state: 'ES',
  zipCode: '29338-000',
  whatsappNumber: '5528999721847',
  whatsappDisplay: '(28) 99972-1847',
  instagramHandle: '@m_e_m_multimarcas',
  instagramUrl: 'https://www.instagram.com/m_e_m_multimarcas/',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Itapemirim,+429+-+Itaipava,+Itapemirim+-+ES,+29338-000',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Av.+Itapemirim,+429+-+Itaipava,+Itapemirim+-+ES,+29338-000&t=&z=17&ie=UTF8&iwloc=&output=embed',
  serviceAreas: ['Itaipava', 'Itaoca', 'Vila de Itapemirim', 'Marataízes', 'Piúma'],
  hours: [
    { days: 'Segunda a Sexta', time: '09:00 às 18:30' },
    { days: 'Sábado', time: '09:00 às 14:00' },
    { days: 'Domingo', time: 'Fechado' },
  ],
} as const;

export const ASSETS = {
  logo: '/src/assets/images/logo-mem-multimarcas-itaipava.png',
  kolmmeLogo: '/src/assets/images/logo-agencia-kolmme-branca.png',
  hero: '/src/assets/images/hero_streetwear_campaign_1796407506205.jpg',
  reinauguracaoPoster: '/src/assets/images/cartaz-reinauguracao-mem-multimarcas-itaipava.png',
  lookCasual: '/src/assets/images/look-casual-masculino-multimarcas.jpg',
  lookTactel: '/src/assets/images/look-litoral-bermuda-tactel-elastano.jpg',
  lookJeans: '/src/assets/images/look-urbano-camisa-bermuda-jeans.jpg',
  tenisVariados: '/src/assets/images/tenis-masculinos-multimarcas-variados.jpg',
  chinelosKennerReef: '/src/assets/images/chinelos-kenner-reef-masculinos.jpg',
  bonesMasculinos: '/src/assets/images/bones-masculinos-multimarcas.jpg',
  acessoriosMasculinos: '/src/assets/images/acessorios-masculinos-relogios-oculos-mochilas.jpg',
  perfumariaMasculina: '/src/assets/images/perfumaria-masculina-importados.jpg',
  storeInterior: '/src/assets/images/store_mem_interior_1796407510587.jpg',
  instaPost1: '/src/assets/images/instagram-mem-multimarcas-loja-itaipava.jpg',
  instaPost2: '/src/assets/images/instagram-mem-multimarcas-chegada-estoque-itaipava.jpg',
  instaPost3: '/src/assets/images/instagram-mem-multimarcas-reinauguracao-itaipava.jpg',
  instaPost4: '/src/assets/images/instagram-mem-multimarcas-camisas-reinauguracao-itaipava.jpg',
} as const;

export interface InstagramPost {
  id: string;
  url: string;
  caption: string;
  label: string;
  image: string;
  imageAlt: string;
}

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'DgBGVfMInbr',
    url: 'https://www.instagram.com/p/DgBGVfMInbr/',
    label: 'Nossa Nova Logo',
    caption: 'Enfim saiu nossa nova logo pra vocês! Nova identidade visual da MeM Multimarcas em Itaipava.',
    image: ASSETS.instaPost1,
    imageAlt: 'Revelação da nova logo e painel da loja MeM Multimarcas em Itaipava, Itapemirim - ES',
  },
  {
    id: 'DgBTkwxIWTY',
    url: 'https://www.instagram.com/p/DgBTkwxIWTY/',
    label: 'Lançamento da Inauguração',
    caption: 'Ativa o sininho! Preparativos da inauguração em Itaipava — só as mais puras, confia na equipe MeM.',
    image: ASSETS.instaPost2,
    imageAlt: 'Preparativos da inauguração e chegada de mercadorias masculinas na MeM Multimarcas em Itaipava, Itapemirim - ES',
  },
  {
    id: 'DgnCxU6o8Hg',
    url: 'https://www.instagram.com/p/DgnCxU6o8Hg/',
    label: 'Reinauguração · 12/12 às 10h',
    caption: 'Os 100 primeiros pagam R$ 1 na bermuda! Reinauguração da MeM Multimarcas com chopp liberado, picolé e coffee break.',
    image: ASSETS.instaPost3,
    imageAlt: 'Reinauguração da MeM Multimarcas em Itaipava, Itapemirim - ES com promoção especial de bermudas masculinas multimarcas',
  },
  {
    id: 'DgpyXl9xASo',
    url: 'https://www.instagram.com/p/DgpyXl9xASo/',
    label: 'Sabadão 12/12 · Ofertas',
    caption: 'Reinauguração da MeM Multimarcas: bermuda por R$ 1 para os 100 primeiros e 100 camisas por apenas R$ 35 cada!',
    image: ASSETS.instaPost4,
    imageAlt: 'Araras de camisas masculinas na loja MeM Multimarcas em Itaipava, Itapemirim - ES para a reinauguração',
  },
];

export type ProductCategory = 'Todos' | 'Roupas' | 'Calçados' | 'Acessórios' | 'Perfumaria';

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'Todos'>;
  dropLabel: string;
  fit: string;
  fabric: string;
  sizes: string[];
  sizeLabel?: string;
  colorway: string;
  availability: string;
  description: string;
  whatsappMessage: string;
  image: string;
  imageAlt: string;
}

export const CATEGORIES: ProductCategory[] = [
  'Todos',
  'Roupas',
  'Calçados',
  'Acessórios',
  'Perfumaria',
];

export const FEATURED_PRODUCTS: ProductItem[] = [
  {
    id: 'look-casual-masculino-multimarcas',
    name: 'Look Casual Masculino Multimarcas',
    category: 'Roupas',
    dropLabel: 'Mais Procurado',
    fit: 'Corte Casual Alinhado',
    fabric: 'Camisas e polos em algodão piquet e malha premium',
    sizes: ['P', 'M', 'G', 'GG'],
    colorway: 'Curadoria Multimarcas',
    availability: 'Disponível na loja em Itaipava',
    description:
      'Camisas masculinas de marcas consagradas — incluindo opções estilo polo e casual alinhado — para quem busca presença e elegância descomplicada no dia a dia ou à noite.',
    whatsappMessage: 'Olá, vim do Site e gostaria de saber mais sobre suas roupas',
    image: ASSETS.lookCasual,
    imageAlt: 'Look masculino casual multimarcas com camisa polo na loja MeM Multimarcas em Itaipava, Itapemirim - ES',
  },
  {
    id: 'look-litoral-bermuda-tactel-elastano',
    name: 'Look Litoral · Bermuda Tactel c/ Elastano',
    category: 'Roupas',
    dropLabel: 'Clima Litoral',
    fit: 'Conforto & Mobilidade',
    fabric: 'Bermuda tactel com elastano de secagem rápida + camisa leve',
    sizes: ['P', 'M', 'G', 'GG'],
    colorway: 'Off-White · Grafite',
    availability: 'Pronta entrega em Itapemirim - ES',
    description:
      'Combinação ideal para o ritmo de Itaipava: bermuda tactel com elastano que não prende os movimentos, combinada com camisas leves e respiráveis. Também temos cuecas boxer na loja.',
    whatsappMessage: 'Olá, vim do Site e gostaria de saber mais sobre suas roupas',
    image: ASSETS.lookTactel,
    imageAlt: 'Moda masculina de verão com camisa e bermuda tactel com elastano na MeM Multimarcas em Itaipava, Itapemirim - ES',
  },
  {
    id: 'look-urbano-camisa-bermuda-jeans',
    name: 'Look Urbano · Camisa & Bermuda Jeans',
    category: 'Roupas',
    dropLabel: 'Clássico Urbano',
    fit: 'Modelagem Moderna',
    fabric: 'Camisa encorpada + bermuda jeans masculina com lavagem atual',
    sizes: ['38', '40', '42', '44', '46'],
    sizeLabel: 'Selecione a numeração desejada',
    colorway: 'Preto · Jeans Médio',
    availability: 'Disponível na loja física',
    description:
      'O encontro da camisa masculina estruturada com a bermuda jeans de caimento impecável. Visual versátil que vai do passeio à saída noturna sem esforço.',
    whatsappMessage: 'Olá, vim do Site e gostaria de saber mais sobre suas roupas',
    image: ASSETS.lookJeans,
    imageAlt: 'Look masculino urbano com camisa preta e bermuda jeans na MeM Multimarcas em Itaipava, Itapemirim - ES',
  },
  {
    id: 'tenis-masculinos-multimarcas-variados',
    name: 'Tênis Masculinos Multimarcas',
    category: 'Calçados',
    dropLabel: 'Modelos Variados',
    fit: 'Conforto Diário',
    fabric: 'Opções casuais, esportivas e streetwear multimarcas',
    sizes: ['39', '40', '41', '42', '43'],
    sizeLabel: 'Selecione a numeração desejada',
    colorway: 'Branco · Preto · Neutros',
    availability: 'Pronta entrega na loja',
    description:
      'Seleção variada de tênis masculinos para diferentes estilos — do clean branco versátil ao sneaker urbano de presença. Consulte os modelos disponíveis na sua numeração pelo WhatsApp.',
    whatsappMessage: 'Olá, vim do Site e gostaria de saber mais sobre Tênis.',
    image: ASSETS.tenisVariados,
    imageAlt: 'Seleção variada de tênis masculinos multimarcas disponíveis na MeM Multimarcas em Itaipava, Itapemirim - ES',
  },
  {
    id: 'chinelos-kenner-reef-masculinos',
    name: 'Chinelos Kenner & Reef',
    category: 'Calçados',
    dropLabel: 'Kenner & Reef',
    fit: 'Palmilha Anatômica',
    fabric: 'Solado tratorado e tiras reforçadas de alta durabilidade',
    sizes: ['39/40', '41/42', '43/44'],
    sizeLabel: 'Selecione a numeração desejada',
    colorway: 'Preto · Neutros · Edições',
    availability: 'Disponível na loja em Itaipava',
    description:
      'Os chinelos masculinos mais procurados do litoral capixaba: linha Kenner e Reef com conforto anatômico, solado resistente e visual marcante para praia, rua e lazer.',
    whatsappMessage: 'Olá, vim do Site e gostaria de saber mais sobre chinelos.',
    image: ASSETS.chinelosKennerReef,
    imageAlt: 'Chinelos masculinos Kenner e Reef disponíveis na loja MeM Multimarcas em Itaipava, Itapemirim - ES',
  },
  {
    id: 'bones-masculinos-multimarcas',
    name: 'Bonés Masculinos Multimarcas',
    category: 'Acessórios',
    dropLabel: 'Essenciais',
    fit: 'Ajuste Regulável',
    fabric: 'Sarja estruturada e modelos aba curva com ótimo caimento',
    sizes: ['Único'],
    sizeLabel: 'Tamanho',
    colorway: 'Preto · Off-White · Oliva',
    availability: 'Disponível na loja física',
    description:
      'Bonés masculinos que fecham qualquer produção — dos clássicos lisos aos modelos estruturados de destaque. Perfeitos para compor o look casual ou streetwear.',
    whatsappMessage: 'Olá, vim do Site e gostaria de saber mais sobre bonés.',
    image: ASSETS.bonesMasculinos,
    imageAlt: 'Bonés masculinos multimarcas estruturados na loja MeM Multimarcas em Itaipava, Itapemirim - ES',
  },
  {
    id: 'acessorios-masculinos-relogios-oculos-mochilas',
    name: 'Relógios, Óculos, Anéis, Carteiras & Mochilas',
    category: 'Acessórios',
    dropLabel: 'Linha Completa',
    fit: 'Acabamento Selecionado',
    fabric: 'Relógios, óculos de sol, anéis, carteiras masculinas e mochilas',
    sizes: ['Relógios', 'Óculos', 'Anéis', 'Carteiras', 'Mochilas'],
    sizeLabel: 'Qual item você procura?',
    colorway: 'Preto · Prata · Couro',
    availability: 'Pronta entrega em Itaipava',
    description:
      'Tudo o que completa o estilo masculino em um só lugar: relógios de presença, óculos de sol, anéis, carteiras masculinas e mochilas funcionais para trabalho, treino ou viagem.',
    whatsappMessage: 'Olá, vim do Site e gostaria de saber mais sobre acessórios.',
    image: ASSETS.acessoriosMasculinos,
    imageAlt: 'Acessórios masculinos como relógios, óculos de sol, anéis, carteiras e mochilas na MeM Multimarcas em Itaipava, Itapemirim - ES',
  },
  {
    id: 'perfumaria-masculina-selecionada',
    name: 'Perfumaria Masculina',
    category: 'Perfumaria',
    dropLabel: 'Assinatura',
    fit: 'Alta Fixação',
    fabric: 'Fragrâncias masculinas marcantes para dia e noite',
    sizes: ['Consultar Fragrâncias'],
    sizeLabel: 'Opção',
    colorway: 'Amadeirados · Frescos · Intensos',
    availability: 'Disponível na loja em Itaipava',
    description:
      'Curadoria de perfumes masculinos para marcar presença em qualquer ocasião — das fragrâncias frescas ideais para o calor do litoral às opções intensas para a noite.',
    whatsappMessage: 'Olá, vim do Site e gostaria de saber mais sobre perfumaria.',
    image: ASSETS.perfumariaMasculina,
    imageAlt: 'Perfumaria masculina selecionada na loja MeM Multimarcas em Itaipava, Itapemirim - ES',
  },
];

export const STORE_CATALOG_INDEX = [
  {
    group: 'Vestuário & Íntima',
    items: ['Camisas masculinas', 'Bermudas tactel com elastano', 'Bermudas jeans', 'Cuecas boxer'],
  },
  {
    group: 'Calçados & Chinelos',
    items: ['Tênis masculinos variados', 'Chinelos Kenner', 'Chinelos Reef'],
  },
  {
    group: 'Acessórios & Bolsas',
    items: ['Bonés', 'Relógios', 'Óculos de sol', 'Anéis', 'Carteiras masculinas', 'Mochilas'],
  },
  {
    group: 'Perfumaria',
    items: ['Perfumes masculinos selecionados'],
  },
] as const;

export const STORE_PILLARS = [
  {
    index: '01',
    title: 'Moda Masculina Completa',
    detail: 'Do vestuário (camisas, bermudas tactel e jeans, cuecas boxer) aos tênis, acessórios e perfumes.',
  },
  {
    index: '02',
    title: 'Chinelos Kenner & Reef',
    detail: 'Modelos masculinos procurados em todo o litoral sul capixaba com pronta entrega na loja.',
  },
  {
    index: '03',
    title: 'Loja Física em Itaipava',
    detail: 'Experimente no corpo com atendimento próximo em Itaipava, Itapemirim - ES.',
  },
  {
    index: '04',
    title: 'Atendimento no WhatsApp',
    detail: 'Consulte numerações, modelos disponíveis e reserve sua peça direto pelo WhatsApp.',
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: 'Quais produtos masculinos encontro na MeM Multimarcas?',
    answer:
      'Trabalhamos com uma linha masculina completa: camisas, bermudas tactel com elastano, bermudas jeans, cuecas boxer, tênis variados, chinelos Kenner e Reef, bonés, relógios, óculos de sol, anéis, carteiras masculinas, mochilas e perfumes.',
  },
  {
    question: 'Vocês trabalham com chinelos Kenner e Reef em Itaipava?',
    answer:
      'Sim! Temos chinelos Kenner e Reef disponíveis na nossa loja física em Itaipava, Itapemirim - ES. Você pode consultar os modelos e numerações em estoque direto pelo nosso WhatsApp.',
  },
  {
    question: 'Posso consultar tamanhos ou reservar uma peça pelo WhatsApp?',
    answer:
      'Sim. Basta clicar em qualquer item do catálogo ou no botão do WhatsApp para falar direto com a equipe, confirmar numeração, ver fotos reais do estoque atual e combinar a retirada na loja.',
  },
  {
    question: 'Onde fica a loja e qual o horário de funcionamento?',
    answer:
      'Estamos na Av. Itapemirim, 429 - Itaipava, Itapemirim - ES (CEP 29338-000), atendendo clientes de toda a região (Itaoca, Vila de Itapemirim, Marataízes e Piúma). Funcionamos de segunda a sexta das 09h às 18h30 e aos sábados das 09h às 14h.',
  },
] as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg = 'Olá, vim do Site e gostaria de saber mais!';
  const encoded = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encoded}`;
}
