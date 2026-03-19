import { Project, Service, Testimonial } from "@/types";

export const mockProjects: Project[] = [
  {
    id: "mock-project-1",
    title: "Casa Horizonte",
    slug: "casa-horizonte",
    description:
      "Residencia de alto padrao com volumetria limpa, luz natural abundante e integracao entre interiores e jardim.",
    location: "Recife - PE",
    type: "Residencial",
    category: "Interiores",
    featured: true,
    coverImage: "/portfolio-1.svg",
    images: [
      { id: "1", url: "/portfolio-1.svg" },
      { id: "2", url: "/portfolio-2.svg" },
    ],
  },
  {
    id: "mock-project-2",
    title: "Atelie Aurora",
    slug: "atelie-aurora",
    description:
      "Espaco comercial com identidade autoral, materiais naturais e atmosfera elegante para atendimento premium.",
    location: "Olinda - PE",
    type: "Comercial",
    category: "Corporativo",
    featured: true,
    coverImage: "/portfolio-2.svg",
    images: [
      { id: "3", url: "/portfolio-2.svg" },
      { id: "4", url: "/portfolio-3.svg" },
    ],
  },
  {
    id: "mock-project-3",
    title: "Apartamento Orla",
    slug: "apartamento-orla",
    description:
      "Projeto de retrofit com paleta neutra, marcenaria sob medida e conforto espacial para vida urbana.",
    location: "Jaboatao - PE",
    type: "Residencial",
    category: "Arquitetura",
    featured: false,
    coverImage: "/portfolio-3.svg",
    images: [{ id: "5", url: "/portfolio-3.svg" }],
  },
];

export const mockServices: Service[] = [
  {
    id: "service-1",
    title: "Projeto Arquitetonico Completo",
    slug: "projeto-arquitetonico-completo",
    description:
      "Concepcao, estudo preliminar, anteprojeto, executivo e acompanhamento tecnico para obras residenciais e comerciais.",
  },
  {
    id: "service-2",
    title: "Design de Interiores",
    slug: "design-de-interiores",
    description:
      "Planejamento de layout, especificacao de materiais, mobiliario e iluminacao para ambientes sofisticados e funcionais.",
  },
  {
    id: "service-3",
    title: "Consultoria Premium",
    slug: "consultoria-premium",
    description:
      "Diagnostico estrategico e direcionamento estetico para quem busca transformar espacos com seguranca e alto padrao.",
  },
];

export const mockTestimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    name: "Mariana Costa",
    role: "Cliente Residencial",
    content:
      "A Palloma traduziu exatamente o que sonhavamos para nossa casa. O resultado ficou elegante e acolhedor.",
    rating: 5,
    featured: true,
  },
  {
    id: "testimonial-2",
    name: "Roberto Almeida",
    role: "Empresario",
    content:
      "O projeto comercial elevou a percepcao da nossa marca. Atendimento impecavel e execucao precisa.",
    rating: 5,
    featured: true,
  },
];
