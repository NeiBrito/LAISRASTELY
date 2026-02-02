
import { ServiceItem, Testimonial } from './types';

export const WHATSAPP_NUMBER = "5571991350761";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Olá, gostaria de garantir meu horário VIP com a Lais Rastely.`;

export const SALON_INFO = {
  name: "Lais Rastely",
  role: "Especialista em Cabelos e Visagismo",
  shortBio: "Olá! Sou Lais Rastely. Minha paixão é ajudar cada cliente a alcançar o melhor potencial de seus cabelos através de um atendimento personalizado e técnicas avançadas de colorimetria.",
  slogan: "Atendimento personalizado e experiência única em beleza",
  address: "R. Direta da Teresinha, 829 - Alto da Terezinha, Salvador - BA",
  hours: "Terça a Sábado, das 09:00 às 19:00",
  instagram: "@lais.rastely"
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'promo1',
    name: "Combo Essencial: Corte + Escova + Lavagem",
    price: "R$ 55,00",
    description: "Higienização completa, corte técnico visagista e finalização impecável."
  },
  {
    id: 'promo2',
    name: "Combo Revitaliza: Hidratação + Corte + Escova",
    price: "R$ 60,00",
    description: "Tratamento de brilho e maciez profundo, renovação do corte e escova modelada."
  },
  {
    id: '3',
    name: "Mechas: Loiro ou Moreno Iluminado",
    price: "A partir de R$ 350,00",
    description: "Técnica personalizada para iluminar o visual. Inclui tonalização e tratamento pós-química."
  },
  {
    id: '4',
    name: "Progressiva",
    price: "R$ 250,00",
    description: "Alisamento térmico para redução de volume, controle de frizz e brilho espelhado."
  },
  {
    id: '5',
    name: "Produção: Penteado e Maquiagem",
    price: "R$ 185,00",
    description: "Produção completa para festas e eventos. Durabilidade e elegância para ocasiões especiais."
  },
  {
    id: '6',
    name: "Tratamentos Capilares",
    price: "R$ 90 - R$ 130",
    description: "Cronograma capilar, Cauterização ou Reconstrução conforme a necessidade do fio."
  }
];

export const COURSES = [
  {
    id: 'course-1',
    title: 'Especialização em Visagismo',
    description: 'Aprenda a arte de harmonizar o visual com a personalidade e o formato do rosto da sua cliente.',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800&auto=format&fit=crop',
    status: 'Vagas Abertas',
    cta: 'Inscrição'
  },
  {
    id: 'course-2',
    title: 'Colorimetria para Profissionais',
    description: 'Domine tons e reflexos. Do moreno iluminado ao loiro platinado com segurança e saúde capilar.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop',
    status: 'Vagas Abertas',
    cta: 'Inscrição'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: "Mariana Silva",
    text: "Simplesmente apaixonada pelo meu novo loiro! A Lais acertou em cheio no tom que eu queria sem danificar nada. O melhor lugar de Salvador para fazer mechas com segurança!",
    rating: 5
  },
  {
    id: '2',
    name: "Carla Bittencourt",
    text: "Meu cabelo estava super danificado, mas a cauterização de algas marinhas foi milagrosa! O brilho e a maciez voltaram na hora. A Lais realmente entende de saúde capilar.",
    rating: 5
  },
  {
    id: '3',
    name: "Beatriz Oliveira",
    text: "O combo de corte e escova é a salvação da minha rotina corrida! Saio do salão pronta para qualquer compromisso com um visual leve e moderno. Atendimento impecável no Caminho das Árvores.",
    rating: 5
  }
];

export const FAQS = [
  {
    question: "Como agendar um horário?",
    answer: "Trabalhamos exclusivamente com hora marcada via WhatsApp para garantir atendimento personalizado e sem espera."
  },
  {
    question: "Quais formas de pagamento?",
    answer: "Aceitamos Cartão de Crédito, Débito e PIX."
  },
  {
    question: "Onde o salão está localizado?",
    answer: "Estamos localizados em Salvador/BA. Ao agendar, enviamos a localização exata para sua comodidade."
  },
  {
    question: "Vocês fazem teste de mechas?",
    answer: "Sim! Para segurança da sua saúde capilar, o teste de mechas é indispensável em procedimentos químicos."
  }
];
