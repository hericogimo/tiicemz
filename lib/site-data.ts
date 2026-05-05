import {
  BadgeCheck,
  Bolt,
  Boxes,
  Camera,
  Cog,
  Factory,
  Gauge,
  Headphones,
  Lightbulb,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  ThermometerSun,
  Wrench
} from "lucide-react";

export const company = {
  name: "Técnica de Instalações Industriais e Comandos Elétricos E.I",
  brand: "TIICE",
  domain: "tiicemz.com",
  email: "geral@tiicemz.com",
  phone: "856 131 320",
  whatsapp: "https://wa.me/258844081757",
  slogan: "A sua preocupação, nós temos a solução."
};

export const navItems = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre Nós", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Projectos", href: "#projectos" },
  { label: "Contactos", href: "#contactos" }
];

export const highlights = [
  "Instalações elétricas",
  "Comandos elétricos",
  "Segurança electrónica",
  "Manutenção industrial"
];

export const aboutCards = [
  {
    title: "Segurança",
    description: "Procedimentos técnicos orientados para protecção de pessoas, equipamentos e instalações.",
    icon: ShieldCheck
  },
  {
    title: "Qualidade",
    description: "Execução cuidada, materiais adequados e acompanhamento responsável em cada projecto.",
    icon: BadgeCheck
  },
  {
    title: "Inovação",
    description: "Soluções actuais para comandos, automação, segurança electrónica e manutenção preventiva.",
    icon: Sparkles
  }
];

export const services = [
  {
    title: "Instalações Elétricas",
    description: "Projectos e execução de redes elétricas residenciais, comerciais e industriais.",
    image: "/assets/instalacoes.jpg",
    icon: Bolt
  },
  {
    title: "Quadros e Comandos Elétricos",
    description: "Montagem, organização e manutenção de quadros e sistemas de comando.",
    image: "/assets/quadros.jpg",
    icon: SlidersHorizontal
  },
  {
    title: "Motores e Geradores",
    description: "Instalação, diagnóstico e assistência técnica para motores e geradores.",
    image: "/assets/motores.jpg",
    icon: Cog
  },
  {
    title: "Testes Termográficos",
    description: "Inspecções preventivas para identificar aquecimentos e riscos elétricos.",
    image: "/assets/termografia.jpg",
    icon: ThermometerSun
  },
  {
    title: "Sistemas de Segurança",
    description: "CCTV, alarmes e soluções de segurança electrónica para espaços críticos.",
    image: "/assets/seguranca.jpg",
    icon: Camera
  },
  {
    title: "Venda de Material Elétrico",
    description: "Fornecimento de material elétrico certificado para instalações e manutenção.",
    image: "/assets/materiais.jpg",
    icon: Boxes
  }
];

export const features = [
  { title: "Equipa qualificada", icon: Factory },
  { title: "Soluções completas", icon: Wrench },
  { title: "Atendimento personalizado", icon: Headphones },
  { title: "Segurança e qualidade", icon: ShieldCheck },
  { title: "Tecnologia moderna", icon: Gauge }
];

export const galleryImages = [
  { src: "/assets/hero.jpg", alt: "Técnico a executar serviços elétricos industriais" },
  { src: "/assets/instalacoes.jpg", alt: "Instalação elétrica realizada pela TIICE" },
  { src: "/assets/quadros.jpg", alt: "Quadros e comandos elétricos montados pela TIICE" },
  { src: "/assets/motores.jpg", alt: "Motores e geradores assistidos pela TIICE" },
  { src: "/assets/termografia.jpg", alt: "Teste termográfico em instalação elétrica" },
  { src: "/assets/seguranca.jpg", alt: "Sistema de segurança electrónica instalado" },
  { src: "/assets/materiais.jpg", alt: "Material elétrico fornecido pela TIICE" }
];

export const values = [
  { title: "Missão", text: "Oferecer produtos e serviços de qualidade nas áreas de instalações industriais e comandos elétricos, com responsabilidade, ética e competência técnica.", icon: Lightbulb },
  { title: "Visão", text: "Ser uma empresa de referência no sector industrial, reconhecida pela segurança, qualidade e soluções inovadoras.", icon: Gauge },
  { title: "Valores", text: "Segurança, Compromisso, Excelência e Integridade.", icon: ShieldCheck }
];
