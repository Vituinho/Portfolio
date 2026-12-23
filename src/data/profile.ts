import { ProfileInfo } from '../types/portfolio';

export const profileData: ProfileInfo = {
  name: 'Victor Emanuel',
  title: { en: 'Software Engineer', pt: 'Engenheiro de Software' },
  age: 17,
  shortIntro: {
    en: 'I build business systems and my own digital products, from data modeling and APIs to interface, tests and deployment.',
    pt: 'Desenvolvo sistemas empresariais e produtos digitais próprios, da modelagem de dados e APIs à interface, testes e publicação.'
  },
  bio: {
    en: "I'm a 17-year-old Software Engineer from Brazil focused on backend and full-stack development, with practical experience in systems for logistics, finance and e-commerce: modular architecture, REST APIs, security, automation, cloud infrastructure and automated testing. I work mainly with TypeScript, Node.js, NestJS, React, Next.js, Python, PHP/Laravel and PostgreSQL, delivering with Docker, CI/CD, AWS and Cloudflare.",
    pt: 'Sou um Engenheiro de Software brasileiro de 17 anos, com foco em backend e desenvolvimento full stack e experiência prática em sistemas de logística, finanças e e-commerce: arquitetura modular, APIs REST, segurança, automação, infraestrutura em nuvem e testes automatizados. Trabalho principalmente com TypeScript, Node.js, NestJS, React, Next.js, Python, PHP/Laravel e PostgreSQL, com entrega via Docker, CI/CD, AWS e Cloudflare.'
  },
  story: {
    en: "At Givova Transportes I developed systems used to run the business: a modular operations platform, driver payments, electronic signature, IT help desk, website and mobile app, along with user support and infrastructure. On my own, I build GuessWord, a vocabulary learning product, and Soluções VMTech, my initiative for custom digital solutions.",
    pt: 'Na Givova Transportes desenvolvi sistemas usados na operação do negócio: plataforma modular de operações, pagamentos de motoristas, assinatura eletrônica, central de chamados, site e aplicativo móvel, além de suporte a usuários e infraestrutura. Por conta própria, desenvolvo o GuessWord, um produto de estudo de vocabulário, e a Soluções VMTech, minha iniciativa de soluções digitais sob medida.'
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
