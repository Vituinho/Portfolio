import { ProfileInfo } from '../types/portfolio';

export const profileData: ProfileInfo = {
  name: 'Victor Emanuel',
  title: { en: 'Software Engineer', pt: 'Engenheiro de Software' },
  age: 17,
  shortIntro: {
    en: 'I build enterprise systems, APIs and cloud infrastructure for logistics, finance and e-commerce.',
    pt: 'Desenvolvo sistemas corporativos, APIs e infraestrutura em nuvem para logística, finanças e e-commerce.'
  },
  bio: {
    en: "I'm a 17-year-old Software Engineer from Brazil specializing in backend and full-stack development of enterprise systems for logistics, finance and e-commerce, with experience in modular architecture, REST APIs, security, cloud infrastructure and automated testing. I work mainly with TypeScript, Node.js, NestJS, Python, FastAPI and PostgreSQL, delivering with Docker, CI/CD and AWS.",
    pt: 'Sou um Engenheiro de Software brasileiro de 17 anos, com atuação em backend e desenvolvimento full stack de sistemas corporativos de logística, finanças e e-commerce, e experiência em arquitetura modular, APIs REST, segurança, infraestrutura em nuvem e testes automatizados. Trabalho principalmente com TypeScript, Node.js, NestJS, Python, FastAPI e PostgreSQL, com entrega via Docker, CI/CD e AWS.'
  },
  story: {
    en: "At Givova Transportes, I'm consolidating the company's logistics and administrative systems into Givova One, a modular platform with centralized authentication and permissions, and I build Givova Sign, its electronic signature platform. I also developed the corporate website and the GVV Paraná e-commerce.",
    pt: 'Na Givova Transportes, estou consolidando os sistemas logísticos e administrativos da empresa no Givova One, uma plataforma modular com autenticação e permissões centralizadas, e desenvolvo o Givova Sign, sua plataforma de assinatura eletrônica. Também desenvolvi o site corporativo e o e-commerce GVV Paraná.'
  },
  goals: {
    en: 'I want to keep growing as a backend and cloud engineer and build an international career, combining hands-on engineering with an understanding of how businesses operate.',
    pt: 'Quero continuar evoluindo como engenheiro backend e de nuvem e construir uma carreira internacional, unindo a prática da engenharia ao entendimento de como as empresas operam.'
  },
  passions: {
    en: 'From January to June 2026, I lived and studied in Canada through the Ganhando o Mundo program, at Princess Margaret Secondary School in Penticton, British Columbia. I communicate in English at an advanced level (C1, EF SET 65/100), and the exchange strengthened my independence, adaptability and cross-cultural communication.',
    pt: 'De janeiro a junho de 2026, morei e estudei no Canadá pelo programa Ganhando o Mundo, na Princess Margaret Secondary School, em Penticton, Colúmbia Britânica. Tenho inglês avançado (C1, EF SET 65/100), e o intercâmbio fortaleceu minha autonomia, adaptação e comunicação intercultural.'
  },
  avatarUrl: '/images/avatar.jpeg',
  cvUrl: { en: '/resume/victor-emanuel-moraes-resume.pdf', pt: '/resume/victor-emanuel-moraes-curriculo.pdf' }
};
