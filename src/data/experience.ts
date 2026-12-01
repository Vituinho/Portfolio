import { Experience } from '../types/portfolio';

export const experienceData: Experience[] = [
  {
    company: 'Givova Transportes',
    position: {
      en: 'Software Engineer',
      pt: 'Engenheiro de Software'
    },
    location: { en: 'Brazil', pt: 'Brasil' },
    startDate: '2026-08',
    description: {
      en: "I develop and evolve Givova Transportes' enterprise systems, from data modeling and business logic to APIs, integrations, infrastructure and security.",
      pt: 'Desenvolvo e evoluo os sistemas corporativos da Givova Transportes, da modelagem de dados e regras de negócio a APIs, integrações, infraestrutura e segurança.'
    },
    technologies: ['TypeScript', 'Next.js', 'Node.js', 'Python', 'FastAPI', 'Laravel', 'PostgreSQL', 'Prisma', 'AWS', 'Docker', 'GitHub Actions', 'Railway'],
    achievements: {
      en: [
        'Develop and enhance enterprise systems, including data modeling, business logic, REST APIs, webhooks and third-party integrations.',
        'Consolidate logistics and administrative systems into Givova One, a modular platform with centralized authentication, RBAC, business-unit access control, auditing and transactional consistency.',
        'Build Givova Sign, an electronic signature platform with individual signing links, private document storage and signed PDF generation.',
        'Implement infrastructure and security with AWS, Docker, Railway and GitHub Actions; manage automated tests, database migrations and backup recovery.',
        'Automate processes with XML documents and Google Sheets, and use generative AI for analysis, development, debugging and code review.'
      ],
      pt: [
        'Desenvolvimento e evolução de sistemas corporativos, com modelagem de dados, regras de negócio, APIs REST, webhooks e integrações com serviços externos.',
        'Consolidação de sistemas logísticos e administrativos no Givova One, plataforma modular com autenticação centralizada, RBAC, controle por unidade, auditoria e consistência transacional.',
        'Desenvolvimento do Givova Sign, plataforma de assinatura eletrônica com links individuais, armazenamento privado de documentos e geração do PDF assinado.',
        'Implementação de infraestrutura e segurança com AWS, Docker, Railway e GitHub Actions; testes automatizados, migrações e recuperação de backups.',
        'Automação de processos com documentos XML e Google Sheets, e uso de IA generativa para análise, desenvolvimento, depuração e revisão de código.'
      ]
    }
  },
  {
    company: "Portal da Cidade Douradina",
    position: {
      en: "Photographer, Cameraman & Content Editor",
      pt: "Fotógrafo, Cinegrafista e Editor de Conteúdo"
    },
    location: {
      en: "Douradina, Paraná, Brazil",
      pt: "Douradina, Paraná, Brasil"
    },
    employmentType: "part-time",
    startDate: "2024-03",
    endDate: "2026-01",
    description: {
      en: "Worked with photography, video recording, image editing, and publishing news for an online news portal. Covered events and created visual content for digital communication.",
      pt: "Trabalhei com fotografia, captação de vídeos, edição de imagens e publicação de notícias em um portal de notícias online. Realizei coberturas de eventos e produzi materiais visuais para comunicação digital."
    },
    technologies: [
      "Adobe Photoshop",
      "Canva",
      "Photography",
      "Video Editing"
    ],
    achievements: {
      en: [
        "Covered local events as photographer and cameraman.",
        "Edited photos and videos for online publication.",
        "Published news and multimedia content for the portal."
      ],
      pt: [
        "Realizei cobertura de eventos como fotógrafo e cinegrafista.",
        "Editei fotos e vídeos para publicação online.",
        "Publiquei notícias e conteúdos multimídia no portal."
      ]
    }
  },
  {
    company: "GazinBank",
    position: {
      en: "Administrative Apprentice",
      pt: "Jovem Aprendiz Administrativo"
    },
    location: {
      en: "Douradina, Paraná, Brazil",
      pt: "Douradina, Paraná, Brasil"
    },
    employmentType: "apprenticeship",
    startDate: "2025-02",
    endDate: "2026-01",
    description: {
      en: "Supported financial operations, accounts payable, document verification and internal business controls.",
      pt: "Apoio a rotinas financeiras, contas a pagar, conferência documental e controles empresariais."
    },
    technologies: [
      "Gazin Systems"
    ],
    achievements: {
      en: [
        "Collaborated in a professional corporate environment.",
        "Strengthened my communication, teamwork, and organizational skills.",
        "Continued building web development projects alongside my professional experience."
      ],
      pt: [
        "Atuei em ambiente corporativo desenvolvendo competências profissionais.",
        "Fortaleci minhas habilidades de comunicação, organização e trabalho em equipe.",
        "Mantive o desenvolvimento de projetos web em paralelo à experiência profissional."
      ]
    }
  }
];
