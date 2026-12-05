export interface DataProjectProps {
  id: string;
  title: string;
  description: string;
  techs: string[];
  image: string;
  category: 'Frontend' | 'Backend' | 'Fullstack' | 'Geotech';
  githubUrl: string;
  deployUrl: string;
  details: {
    overview: string;
    architecture: string[];
  };
}

export const DataProjects: DataProjectProps[] = [
  {
    id: "0",
    title: "A Forja – SaaS de Agendamento & Automação",
    description:
      "Plataforma SaaS para automação de agendas de barbearias, bloqueio dinâmico de conflitos por duração de serviço e notificações transacionais via WhatsApp.",
    techs: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Fastify",
      "MongoDB",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Evolution API",
      "Oracle Cloud",
      "Jest",
    ],
    image: "/a-forja-barber.png",
    category: "Fullstack",
    githubUrl: "https://github.com/jonatasem/a_forja",
    deployUrl: "https://a-forja-jet.vercel.app",
    details: {
      overview:
        "Solução SaaS desenvolvida para eliminar conflitos de agenda e reduzir faltas em barbearias por meio de cálculos dinâmicos de disponibilidade e mensageria assíncrona automatizada via WhatsApp.",
      architecture: [
        "Algoritmo de disponibilidade dinâmica que calcula a duração real de cada serviço para filtrar horários e impedir sobreposição de agendamentos.",
        "API RESTful em Node.js, Fastify e TypeScript (arquitetura Controller-Service) com autenticação stateless via JWT, validação estrita com Zod e testes unitários em Jest.",
        "Orquestração de containers Docker (Evolution API, PostgreSQL e Redis) em VPS Linux na Oracle Cloud para processamento assíncrono de mensagens e alta disponibilidade.",
        "Frontend responsivo (Mobile-First) em Next.js App Router e Tailwind CSS com validação integrada via React Hook Form e Zod.",
      ],
    },
  },
  {
    id: "1",
    title: "AgroFlow – Gestão Operacional & CMMS Agrícola",
    description:
      "Sistema CMMS full-stack para controle de ordens de serviço de frotas agrícolas, apuração de MTTR e SLAs entre setores com RBAC e alta performance.",
    techs: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Fastify",
      "Prisma ORM",
      "MongoDB",
      "JWT",
      "RBAC",
      "Zod",
      "Jest",
      "Railway",
    ],
    image: "/agro-flow.png",
    category: "Fullstack",
    githubUrl: "https://github.com/jonatasem/agro-flow",
    deployUrl: "https://agro-flow-ivory.vercel.app",
    details: {
      overview:
        "Plataforma desenvolvida para substituir controles manuais de manutenção de frotas agrícolas, centralizando ordens de serviço (O.S.) por equipamento e calculando indicadores operacionais de MTTR e SLAs em tempo real.",
      architecture: [
        "Backend em Node.js e Fastify estruturado com plugins, hooks preHandler e arquitetura Controller-Service, garantindo controle de acesso granular por perfil (RBAC) e JWT.",
        "Agregações e persistência com Prisma ORM e MongoDB, agrupando múltiplos chamados na mesma O.S. ativa e controlando estados de atendimento por setor (iniciar, pausar, retomar e finalizar).",
        "Frontend migrado para Next.js (App Router com SSR e Server Actions) para eliminar gargalos de latência na autenticação e problemas de hidratação, com layout adaptativo (cards no mobile, tabelas no desktop).",
        "Validação defensiva de entradas em runtime com Zod e suíte completa de testes unitários automatizados com Jest.",
      ],
    },
  },
];