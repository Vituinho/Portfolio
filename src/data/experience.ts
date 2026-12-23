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
    periodLabel: { en: '2026', pt: '2026' },
    description: {
      en: "I worked in the IT area of a road transport company, developing its business systems, automating internal routines and supporting the people and equipment that used them.",
      pt: 'Atuei na área de Tecnologia da Informação de uma transportadora rodoviária, desenvolvendo os sistemas de negócio, automatizando rotinas internas e dando suporte às pessoas e aos equipamentos que os usavam.'
    },
    technologies: ['TypeScript', 'Next.js', 'Node.js', 'NestJS', 'Fastify', 'Laravel', 'Python', 'FastAPI', 'React Native', 'PostgreSQL', 'Prisma', 'AWS', 'Docker', 'GitHub Actions', 'Railway'],
    achievements: {
      en: [
        'Built Givova One, a modular platform that brought operations, routing, driver payments and IT support under one login, with roles, auditing and encrypted data.',
        'Built the driver payment system and Givova Sign, the electronic signature platform with individual links and an audit trail.',
        'Developed the IT help desk and migrated its API from FastAPI to NestJS.',
        'Developed the company website, its ANTT freight calculator, the Android app and the GVV Paraná online store.',
        'Automated internal routines, such as checking freight XML documents against spreadsheets and collecting barcodes offline.',
        'Provided technical support to users and worked on installations, infrastructure, backups and computer monitoring.'
      ],
      pt: [
        'Desenvolvimento do Givova One, plataforma modular que reuniu operação, roteirização, pagamentos de motoristas e suporte de TI em um só acesso, com papéis, auditoria e dados cifrados.',
        'Desenvolvimento do sistema de pagamentos de motoristas e do Givova Sign, plataforma de assinatura eletrônica com links individuais e trilha de auditoria.',
        'Desenvolvimento da central de chamados de TI e migração da API de FastAPI para NestJS.',
        'Desenvolvimento do site da empresa, da calculadora de frete ANTT, do aplicativo Android e da loja online GVV Paraná.',
        'Automação de rotinas internas, como a conferência de XML de frete com planilhas e a coleta offline de códigos de barras.',
        'Suporte técnico a usuários, instalações, infraestrutura, backups e monitoramento de computadores.'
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
