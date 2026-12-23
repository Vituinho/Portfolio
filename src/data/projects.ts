import { Project } from '../types/portfolio';

export const projectsData: Project[] = [
  {
    id: 'givova-one', slug: 'givova-one',
    image: '/images/projects/givova-one/dashboard.webp', imageKind: 'demo',
    screens: [
      { src: '/images/projects/givova-one/dashboard.webp', width: 1920, height: 1080, title: { en: "Main dashboard", pt: "Painel principal" }, alt: { en: "Home screen listing the platform modules and administration summary, with demonstration data", pt: "Tela inicial com os módulos da plataforma e o resumo administrativo, com dados de demonstração" } },
      { src: '/images/projects/givova-one/harpia.webp', width: 1920, height: 1080, title: { en: "Harpia V2", pt: "Harpia V2" }, alt: { en: "Shipment monitoring: routes, units, drivers, vehicles and monitoring status for fictitious loads", pt: "Monitoramento de cargas: rotas, unidades, motoristas, veículos e situação de monitoramento de cargas fictícias" } },
      { src: '/images/projects/givova-one/roteirizador.webp', width: 1920, height: 1080, title: { en: "Route Planner", pt: "Roteirizador" }, alt: { en: "Route with driver, vehicle capacity, ordered stops, simulated distance and a map", pt: "Rota com motorista, capacidade do veículo, paradas ordenadas, distância simulada e mapa" } },
      { src: '/images/projects/givova-one/pagamentos.webp', width: 1920, height: 1080, title: { en: "Payments", pt: "Pagamentos" }, alt: { en: "Payment requests by stage, filters and a request list with fictitious drivers and routes", pt: "Solicitações de pagamento por etapa, filtros e lista de solicitações com motoristas e rotas fictícios" } },
      { src: '/images/projects/givova-one/suporte-ti.webp', width: 1920, height: 1080, title: { en: "IT Support", pt: "Suporte TI" }, alt: { en: "Ticket queue with indicators, filters and demonstration tickets", pt: "Fila de chamados com indicadores, filtros e chamados de demonstração" } }
    ],
    imageAlt: { en: 'Givova One main dashboard with demonstration data', pt: 'Painel principal do Givova One com dados de demonstração' },
    title: { en: 'Givova One', pt: 'Givova One' },
    description: {
      en: "A modular enterprise platform that brings Givova Transportes' logistics, financial and support operations into one system with shared authentication, permissions and records.",
      pt: 'Plataforma corporativa modular que reúne as operações logísticas, financeiras e de suporte da Givova Transportes em um único sistema, com autenticação, permissões e cadastros compartilhados.'
    },
    longDescription: {
      en: "Givova One consolidates the company's operational systems into a single modular monolith built with Next.js 16, TypeScript, Prisma 7 and PostgreSQL. Its modules cover operations and shipment monitoring (Harpia V2), route planning with truck routing and ANTT minimum freight reference, driver payments with approval workflows and IT support tickets, over a shared registry of drivers, vehicles and organizational records. The platform is private; it is in development and staging validation.",
      pt: "O Givova One consolida os sistemas operacionais da empresa em um único monólito modular construído com Next.js 16, TypeScript, Prisma 7 e PostgreSQL. Seus módulos cobrem operação e monitoramento de cargas (Harpia V2), roteirização com rotas para caminhões e referência do piso mínimo da ANTT, pagamentos de motoristas com fluxos de aprovação e chamados de TI, sobre um cadastro compartilhado de motoristas, veículos e registros organizacionais. A plataforma é privada; está em desenvolvimento e validação em homologação."
    },
    coverLabel: { en: 'Operations → Logistics → Finance → Support', pt: 'Operação → Logística → Financeiro → Suporte' },
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Better Auth', 'Docker', 'GitHub Actions', 'Railway', 'AWS S3', 'Amazon SES', 'Playwright'],
    coreTechnologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker'],
    categoryLabel: { en: 'Enterprise Management Platform', pt: 'Plataforma de Gestão Empresarial' },
    category: 'Enterprise Platform', kind: 'professional', source: 'private', featured: true, status: 'staging',
    myRole: {
      en: 'Platform engineering: architecture, authentication and permissions, data modeling, consolidation of existing systems, testing and CI/CD',
      pt: 'Engenharia da plataforma: arquitetura, autenticação e permissões, modelagem de dados, consolidação dos sistemas existentes, testes e CI/CD'
    },
    highlights: {
      en: ["Modular architecture with centralized authentication (Better Auth), roles, business-unit access control and audit trails.","Payments module with segregation of duties enforced on the server: whoever registers a request cannot approve or pay it.","TOTP second factor for sensitive operations and encrypted banking data and attachments (AES-GCM).","Route planning with Nearest Neighbor and 2-opt heuristics and OpenRouteService.","Encrypted PostgreSQL backups with restore verification, scheduled on Linux.","Database migrations with unit, integration and browser (E2E) tests in CI."],
      pt: ["Arquitetura modular com autenticação centralizada (Better Auth), papéis, controle de acesso por unidade e trilhas de auditoria.","Módulo de Pagamentos com segregação de funções aplicada no servidor: quem registra uma solicitação não pode aprová-la nem pagá-la.","Segundo fator TOTP para operações sensíveis e dados bancários e anexos cifrados (AES-GCM).","Roteirização com as heurísticas Nearest Neighbor e 2-opt e OpenRouteService.","Backups cifrados do PostgreSQL com verificação de restauração, agendados em Linux.","Migrações de banco com testes unitários, de integração e de navegador (E2E) em CI."]
    },
    challenges: {
      en: 'Replace separate, partly inherited operational systems with one secure platform that shares users, permissions and records.',
      pt: 'Substituir sistemas operacionais separados, em parte herdados, por uma única plataforma segura que compartilha usuários, permissões e cadastros.'
    }
  },
  {
    id: 'givova-sign', slug: 'givova-sign',
    image: '/images/projects/givova-sign/dashboard.webp', imageKind: 'demo',
    screens: [
      { src: '/images/projects/givova-sign/dashboard.webp', width: 1920, height: 1080, title: { en: "Dashboard", pt: "Painel" }, alt: { en: "Signing requests by status, documents awaiting signature and recent activity, with demonstration data", pt: "Solicitações de assinatura por status, documentos aguardando assinatura e atividade recente, com dados de demonstração" } },
      { src: '/images/projects/givova-sign/documents.webp', width: 1920, height: 1080, title: { en: "Document management", pt: "Gestão de documentos" }, alt: { en: "Searchable document list with signers, signing progress and status filters", pt: "Lista pesquisável de documentos com signatários, progresso das assinaturas e filtros por status" } },
      { src: '/images/projects/givova-sign/new-document.webp', width: 1920, height: 1080, title: { en: "New document and signers", pt: "Novo documento e signatários" }, alt: { en: "Document creation wizard: original file, default signers and individual signer invitations", pt: "Assistente de criação: arquivo original, signatários padrão e convites individuais" } },
      { src: '/images/projects/givova-sign/signature.webp', width: 1920, height: 1080, title: { en: "Signing experience", pt: "Experiência de assinatura" }, alt: { en: "Signer view of the PDF with the handwritten signature and the electronic signature confirmation", pt: "Visão do signatário com o PDF, a assinatura desenhada e a confirmação da assinatura eletrônica" } },
      { src: '/images/projects/givova-sign/audit-trail.webp', width: 1920, height: 1080, title: { en: "Audit trail", pt: "Trilha de auditoria" }, alt: { en: "Chronological events for every document: sends, link opens, views and signatures", pt: "Eventos em ordem cronológica de cada documento: envios, aberturas de link, visualizações e assinaturas" } },
      { src: '/images/projects/givova-sign/mobile-signing.webp', width: 1440, height: 810, title: {"en":"Signing on a phone","pt":"Assinatura no celular"}, alt: {"en":"Three phone screens: the document, the drawn signature and the confirmation, with a fictitious contract","pt":"Três telas no celular: o documento, a assinatura desenhada e a confirmação, com um contrato fictício"} }
    ],
    imageAlt: { en: 'Givova Sign dashboard with demonstration data', pt: 'Painel do Givova Sign com dados de demonstração' },
    title: { en: 'Givova Sign', pt: 'Givova Sign' },
    description: {
      en: 'A private electronic signature and document management platform that digitizes corporate signing, from individual invitations to the final signed PDF.',
      pt: 'Plataforma privada de assinatura eletrônica e gestão de documentos que digitaliza as assinaturas corporativas, do convite individual ao PDF final assinado.'
    },
    longDescription: {
      en: "Givova Sign replaces paper-based signing. An administrator uploads a PDF, registers the signers, places the signature fields and sends each person an individual link. Signers draw their signature on screen, also on mobile, and the platform generates the final PDF with an audit record. A Fastify API with Prisma and PostgreSQL serves a React panel; files are encrypted in a private bucket, emails go through Amazon SES and encrypted backups go to AWS S3. It is an electronic signature with an audit trail, not an ICP-Brasil qualified digital signature.",
      pt: "O Givova Sign substitui a assinatura em papel. A administração envia um PDF, cadastra os signatários, posiciona os campos e dispara um link individual para cada pessoa. O signatário desenha a assinatura na tela, inclusive no celular, e a plataforma gera o PDF final com comprovante de auditoria. Uma API Fastify com Prisma e PostgreSQL atende um painel React; os arquivos ficam cifrados em um bucket privado, os e-mails saem pelo Amazon SES e os backups cifrados vão para o AWS S3. É uma assinatura eletrônica com trilha de auditoria, não uma assinatura digital qualificada ICP-Brasil."
    },
    coverLabel: { en: 'Upload → Invite → Sign → PDF', pt: 'Envio → Convite → Assinatura → PDF' },
    technologies: ['TypeScript', 'React', 'Node.js', 'Fastify', 'Prisma', 'PostgreSQL', 'Better Auth', 'Tailwind CSS', 'Docker', 'Terraform', 'AWS S3', 'Amazon SES', 'Railway', 'CI/CD'],
    coreTechnologies: ['React', 'Fastify', 'PostgreSQL', 'Prisma', 'Amazon SES'],
    categoryLabel: { en: 'Electronic Signature Platform', pt: 'Plataforma de Assinatura Eletrônica' },
    category: 'Enterprise Platform', kind: 'professional', source: 'private', featured: true, status: 'live',
    myRole: {
      en: 'Full-stack development, signing workflow, document storage and infrastructure',
      pt: 'Desenvolvimento full stack, fluxo de assinatura, armazenamento de documentos e infraestrutura'
    },
    highlights: {
      en: ["Individual signing links, delegated signing and alternative signer groups, with scheduled sending.","Administrator access with Argon2id passwords, mandatory TOTP and revocable sessions.","Files encrypted with AES-256-GCM and checked by SHA-256 on every read; no public PDF URLs.","Final PDF generation with pdf-lib and an audit record.","Encrypted, verified backups, with AWS resources described in Terraform."],
      pt: ["Links individuais de assinatura, delegação e grupos de signatários alternativos, com envio agendado.","Acesso administrativo com senha Argon2id, TOTP obrigatório e sessões revogáveis.","Arquivos cifrados com AES-256-GCM e conferidos por SHA-256 a cada leitura; nenhum PDF com URL pública.","Geração do PDF final com pdf-lib e comprovante de auditoria.","Backups cifrados e verificados, com os recursos AWS descritos em Terraform."]
    },
    challenges: {
      en: 'Move corporate document signing off paper while keeping documents private and every signature traceable.',
      pt: 'Tirar as assinaturas de documentos corporativos do papel, mantendo os documentos privados e cada assinatura rastreável.'
    }
  },
  {
    id: 'givova-website', slug: 'givova-website',
    image: '/images/projects/givova-website/home.webp', imageKind: 'published',
    screens: [
      { src: '/images/projects/givova-website/home.webp', width: 1440, height: 810, title: {"en":"Home","pt":"Página inicial"}, alt: {"en":"Givova Transportes homepage with logistics services, quote and tracking options","pt":"Página inicial da Givova Transportes com serviços de logística, cotação e rastreamento"} },
      { src: '/images/projects/givova-website/antt.webp', width: 1440, height: 810, title: {"en":"ANTT minimum freight","pt":"Piso mínimo ANTT"}, alt: {"en":"Public minimum freight calculator with vehicle selection, route fields and a map","pt":"Calculadora pública do piso mínimo de frete com escolha de veículo, campos de rota e mapa"} }
    ],
    imageAlt: { en: 'Givova Transportes homepage with logistics services, quotation and tracking options', pt: 'Página inicial da Givova Transportes com serviços de logística, cotação e rastreamento' },
    title: { en: 'Givova Transportes', pt: 'Givova Transportes' },
    description: {
      en: 'The corporate website of a Brazilian road transport and logistics company, with B2B quote requests, shipment tracking and an ANTT minimum freight calculator.',
      pt: 'Site corporativo de uma transportadora rodoviária brasileira, com solicitação de cotações B2B, rastreamento de cargas e calculadora do piso mínimo da ANTT.'
    },
    longDescription: {
      en: "A rebuild of the Givova Transportes website as a fast Next.js site. It presents the freight services, a coverage map and a shipment tracking entry point, and it grew to include a public ANTT minimum freight calculator that draws the truck route on a map and estimates tolls, the download page of the company's Android app and a private fleet dashboard. Quote and contact forms are validated with Zod on client and server, with rate limiting.",
      pt: "Uma reconstrução do site da Givova Transportes como um site Next.js rápido. Ele apresenta os serviços de transporte, um mapa de cobertura e o acesso ao rastreamento, e passou a incluir uma calculadora pública do piso mínimo de frete da ANTT, que desenha a rota do caminhão no mapa e estima pedágios, a página de download do aplicativo Android da empresa e um painel privado de frota. Os formulários de cotação e contato são validados com Zod no cliente e no servidor, com limite de requisições."
    },
    coverLabel: { en: 'Company → Services → Quote', pt: 'Empresa → Serviços → Cotação' },
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'MapLibre', 'Supabase', 'PostgreSQL', 'Zod', 'React Hook Form', 'Vitest', 'Playwright', 'cPanel'],
    coreTechnologies: ['Next.js', 'TypeScript', 'MapLibre', 'Zod', 'Playwright'],
    categoryLabel: { en: 'Corporate Website', pt: 'Site Corporativo' },
    category: 'Corporate Website', kind: 'professional', source: 'private', featured: true, status: 'live',
    demoUrl: 'https://givovatransportes.com.br',
    myRole: { en: 'Full-stack development and deployment', pt: 'Desenvolvimento full stack e deploy' },
    highlights: {
      en: ["Public ANTT minimum freight calculator with route map and toll estimates built from open data and official tariffs.","Private dashboard with live shifts, trip history and routes of the mobile app users.","Quote and contact forms validated with Zod on client and server, with rate limiting.","Unit, end-to-end and accessibility tests with Vitest, Playwright and axe."],
      pt: ["Calculadora pública do piso mínimo da ANTT com mapa da rota e estimativa de pedágios a partir de dados abertos e tarifas oficiais.","Painel privado com jornadas ao vivo, histórico de viagens e rotas dos usuários do aplicativo.","Formulários de cotação e contato validados com Zod no cliente e no servidor, com limite de requisições.","Testes unitários, end-to-end e de acessibilidade com Vitest, Playwright e axe."]
    },
    challenges: {
      en: 'Give a regional logistics company a fast, credible web presence that turns visitors into quote requests on any device.',
      pt: 'Dar a uma empresa de logística regional uma presença digital rápida e confiável, que transforme visitantes em pedidos de cotação em qualquer dispositivo.'
    }
  },
  {
    id: 'givova-app', slug: 'givova-app',
    image: '/images/projects/givova-app/telas.webp', imageKind: 'demo',
    screens: [
      { src: '/images/projects/givova-app/telas.webp', width: 1440, height: 810, title: {"en":"Home, sign-in and recovery","pt":"Início, acesso e recuperação"}, alt: {"en":"Android app running in an emulator: home with tracking, sign-in form and password recovery","pt":"Aplicativo Android em emulador: início com rastreamento, formulário de acesso e recuperação de senha"} }
    ],
    imageAlt: { en: "Three screens of the Givova Android app: home, sign-in and password recovery", pt: "Três telas do aplicativo Android da Givova: início, acesso e recuperação de senha" },
    title: { en: 'Givova Mobile App', pt: 'Aplicativo Givova' },
    description: {
      en: "The Android app of Givova Transportes: tracking and quote screens, plus consent-based location sharing during shifts for authorized employees.",
      pt: "O aplicativo Android da Givova Transportes: telas de rastreamento e cotação, além de compartilhamento de localização durante a jornada, com consentimento, para colaboradores autorizados."
    },
    longDescription: {
      en: "Built with React Native and Expo in TypeScript. Employees sign in with accounts created by the administration and, when authorized and after consenting, share their location during a shift; a web dashboard protected by a second factor shows it. Authentication and data run on a self-hosted Supabase-compatible stack on Railway with PostgreSQL. The signed APK is distributed for internal use from the company website, with its SHA-256 published for verification.",
      pt: "Desenvolvido com React Native e Expo em TypeScript. O colaborador entra com uma conta criada pela administração e, quando autorizado e após consentir, compartilha a localização durante a jornada; um painel web protegido por segundo fator a exibe. Autenticação e dados rodam em uma stack compatível com Supabase, no Railway, com PostgreSQL. O APK assinado é distribuído para uso interno pelo site da empresa, com o SHA-256 publicado para conferência."
    },
    coverLabel: { en: 'Consent → Shift → Monitor', pt: 'Consentimento → Jornada → Painel' },
    technologies: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL', 'Railway', 'Zod', 'Jest'],
    coreTechnologies: ['React Native', 'Expo', 'TypeScript', 'PostgreSQL'],
    categoryLabel: { en: 'Mobile App', pt: 'Aplicativo Móvel' },
    category: 'Mobile', kind: 'professional', source: 'private', featured: true,
    myRole: { en: 'Mobile, backend infrastructure and release', pt: 'Aplicativo, infraestrutura de backend e publicação' },
    highlights: {
      en: ["Location sharing only for authorized employees, after consent, with defined retention and access audit.","Web monitor with role checks and TOTP second factor.","Backend stack provisioned as code on Railway, with verified backups.","Signed Android builds checked before release."],
      pt: ["Localização compartilhada apenas por colaboradores autorizados, após consentimento, com retenção definida e auditoria de acesso.","Painel web com verificação de papéis e segundo fator TOTP.","Backend provisionado como código no Railway, com backups verificados.","Builds Android assinados e conferidos antes da publicação."]
    },
    challenges: {
      en: "Give the operation visibility of drivers on duty while keeping tracking explicit, limited and auditable.",
      pt: "Dar à operação visibilidade dos motoristas em jornada mantendo o rastreamento explícito, limitado e auditável."
    }
  },
  {
    id: 'givova-pagamentos', slug: 'givova-pagamentos',
    image: '/images/projects/givova-pagamentos/visao-geral.webp', imageKind: 'demo',
    screens: [
      { src: '/images/projects/givova-pagamentos/visao-geral.webp', width: 1440, height: 810, title: {"en":"Overview","pt":"Visão geral"}, alt: {"en":"Payment queue with indicators by stage and fictitious requests, with masked documents","pt":"Fila de pagamentos com indicadores por etapa e solicitações fictícias, com documentos mascarados"} },
      { src: '/images/projects/givova-pagamentos.webp', width: 1904, height: 940, title: {"en":"Sign-in","pt":"Acesso"}, alt: {"en":"Sign-in screen for corporate users","pt":"Tela de acesso para usuários corporativos"} }
    ],
    imageAlt: { en: "Givova Pagamentos overview with demonstration payment requests", pt: "Visão geral do Givova Pagamentos com solicitações de demonstração" },
    title: { en: 'Givova Pagamentos', pt: 'Givova Pagamentos' },
    description: {
      en: 'A business system for Givova Transportes that tracks every payment from request to receipt, with authentication, permissions and operational workflows.',
      pt: 'Sistema de negócio da Givova Transportes que acompanha cada pagamento da solicitação ao comprovante, com autenticação, permissões e fluxos operacionais.'
    },
    longDescription: {
      en: "Givova Pagamentos replaces scattered payment requests with one controlled workflow for driver payments: request, review, correction, approval and proof of payment, with a complete history. It gained a driver and vehicle registry imported from spreadsheets, route and date filters, configurable payment splits and secure attachment previews. A Next.js frontend works with a Laravel API, Sanctum sessions and PostgreSQL, deployed across Railway and cPanel. It records payments made outside the system and has no bank integration. Its workflows were then rebuilt as the Payments module of Givova One.",
      pt: "O Givova Pagamentos substitui solicitações dispersas por um fluxo controlado de pagamentos de motoristas: solicitação, análise, correção, aprovação e comprovante, com histórico completo. Ganhou cadastro de motoristas e veículos importado de planilhas, filtros por rota e data, divisão configurável do pagamento e pré-visualização segura de anexos. Um frontend Next.js trabalha com uma API Laravel, sessões Sanctum e PostgreSQL, implantados entre Railway e cPanel. O sistema registra pagamentos feitos fora dele e não tem integração bancária. Depois, seus fluxos foram reconstruídos como o módulo de Pagamentos do Givova One."
    },
    coverLabel: { en: 'Request → Payment → Receipt', pt: 'Solicitação → Pagamento → Comprovante' },
    technologies: ['Next.js', 'React', 'Laravel', 'PHP', 'PostgreSQL', 'Railway', 'cPanel'],
    coreTechnologies: ['Next.js', 'Laravel', 'PostgreSQL', 'Railway'],
    categoryLabel: { en: 'Payment Management System', pt: 'Sistema de Gestão de Pagamentos' },
    category: 'Business Systems', kind: 'professional', source: 'private', featured: true, status: 'live',
    myRole: { en: 'Full-stack development, backend integrations and deployment', pt: 'Desenvolvimento full stack, integrações de backend e deploy' },
    highlights: {
      en: ["Role-based workflow for administration, logistics and finance, with a traceable history.","Driver and vehicle registry with spreadsheet import and idempotent route backfill.","Secure attachment previews and soft deletion of unpaid requests.","Same-origin gateway between the cPanel frontend and the API."],
      pt: ["Fluxo por perfil para administração, logística e financeiro, com histórico rastreável.","Cadastro de motoristas e veículos com importação de planilha e preenchimento idempotente de rotas.","Pré-visualização segura de anexos e exclusão lógica de solicitações não pagas.","Gateway de mesma origem entre o frontend no cPanel e a API."]
    },
    challenges: {
      en: 'Give the operations and finance teams one traceable place to request, follow and prove payments.',
      pt: 'Dar às equipes de operação e financeiro um único lugar rastreável para solicitar, acompanhar e comprovar pagamentos.'
    }
  },
  {
    id: 'givova-ticketing', slug: 'givova-ticketing',
    image: '/images/projects/givova-suporte/atendimento.webp', imageKind: 'demo',
    screens: [
      { src: '/images/projects/givova-suporte/atendimento.webp', width: 1440, height: 810, title: {"en":"Ticket handling","pt":"Atendimento"}, alt: {"en":"Ticket queue beside an open ticket with status, priority and resolve actions, with demonstration data","pt":"Fila de chamados ao lado de um chamado aberto com situação, prioridade e ações, com dados de demonstração"} },
      { src: '/images/projects/givova-suporte/fila.webp', width: 1440, height: 810, title: {"en":"Queue","pt":"Fila"}, alt: {"en":"Technician queue with indicators and demonstration tickets","pt":"Fila do técnico com indicadores e chamados de demonstração"} },
      { src: '/images/projects/givova-suporte/novo-chamado.webp', width: 1440, height: 810, title: {"en":"New ticket","pt":"Novo chamado"}, alt: {"en":"Form where employees choose the problem type to open a ticket","pt":"Formulário em que o colaborador escolhe o tipo de problema para abrir um chamado"} },
      { src: '/images/projects/givova-suporte.webp', width: 1905, height: 941, title: {"en":"Help desk home","pt":"Página inicial"}, alt: {"en":"IT support home page with ticket creation and tracking options","pt":"Página inicial do suporte de TI com abertura e acompanhamento de chamados"} }
    ],
    imageAlt: { en: "Givova IT help desk technician panel with a demonstration ticket", pt: "Painel do técnico na central de chamados da Givova, com um chamado de demonstração" },
    title: { en: 'Givova Suporte', pt: 'Givova Suporte' },
    description: {
      en: "The IT help desk of Givova Transportes: employees open and follow tickets without a login, and technicians work a queue with statuses, messages and alerts.",
      pt: "A central de chamados de TI da Givova Transportes: colaboradores abrem e acompanham chamados sem login, e os técnicos atendem uma fila com situações, mensagens e alertas."
    },
    longDescription: {
      en: "Employees pick the problem type, optionally paste a screenshot and receive a protocol and a private key to follow the ticket. Technicians sign in to a queue with indicators, filters and new-ticket alerts, take ownership and message the requester. The first version used FastAPI; I migrated it to a NestJS API on Node.js with PostgreSQL, a statically exported Next.js frontend and a PHP same-origin proxy on cPanel, with a verified database transfer. Its features were also rebuilt as the IT Support module of Givova One.",
      pt: "O colaborador escolhe o tipo de problema, pode colar um print e recebe um protocolo e uma chave privada para acompanhar o chamado. O técnico entra em uma fila com indicadores, filtros e alerta de novos chamados, assume o atendimento e envia mensagens a quem pediu. A primeira versão usava FastAPI; migrei para uma API NestJS em Node.js com PostgreSQL, um frontend Next.js exportado estaticamente e um proxy PHP de mesma origem no cPanel, com transferência de banco verificada. Seus recursos também foram reconstruídos como o módulo Suporte TI do Givova One."
    },
    coverLabel: { en: 'Requests → Workflow → Resolution', pt: 'Solicitações → Atendimento → Resolução' },
    technologies: ['TypeScript', 'Node.js', 'NestJS', 'PostgreSQL', 'Next.js', 'React', 'Tailwind CSS', 'PHP', 'Docker', 'Railway', 'cPanel'],
    coreTechnologies: ['NestJS', 'PostgreSQL', 'Next.js', 'PHP'],
    categoryLabel: { en: 'IT Support System', pt: 'Sistema de Suporte de TI' },
    category: 'Business Systems', kind: 'professional', featured: true, status: 'live',
    myRole: { en: 'Development, API migration and deployment', pt: 'Desenvolvimento, migração da API e deploy' },
    highlights: {
      en: ["Ticket access key kept in the URL fragment and sent only in a request header.","Concurrent actions serialized with row locks in PostgreSQL.","Staged migration from FastAPI to NestJS with a read-only database report and verified transfer.","Containerized API on a private network behind a proxy with a route allow-list."],
      pt: ["Chave de acesso do chamado no fragmento da URL, enviada apenas em cabeçalho.","Ações concorrentes serializadas com bloqueio de linha no PostgreSQL.","Migração em etapas de FastAPI para NestJS, com relatório somente leitura e transferência verificada do banco.","API em contêiner em rede privada, atrás de um proxy com lista de rotas permitidas."]
    },
    challenges: {
      en: 'Organize internal IT support around a traceable workflow and clear communication with employees.',
      pt: 'Organizar o suporte interno de TI com um fluxo rastreável e comunicação clara com os colaboradores.'
    }
  },
  {
    id: 'givova-monitoring', slug: 'givova-monitoring',
    image: '/images/projects/givova-monitor/painel.webp', imageKind: 'demo',
    screens: [
      { src: '/images/projects/givova-monitor/painel.webp', width: 1440, height: 810, title: {"en":"Dashboard","pt":"Painel"}, alt: {"en":"Online and offline computers, average processor and memory use and computers by department, all fictitious","pt":"Computadores online e offline, uso médio de processador e memória e máquinas por setor, todos fictícios"} },
      { src: '/images/projects/givova-monitor/setores.webp', width: 1440, height: 810, title: {"en":"Departments","pt":"Setores"}, alt: {"en":"Computers grouped by department with online and offline counts, in demonstration mode","pt":"Computadores agrupados por setor com contagem de online e offline, em modo demonstração"} },
      { src: '/images/projects/givova-monitor/alertas.webp', width: 1440, height: 810, title: {"en":"Alerts","pt":"Alertas"}, alt: {"en":"Active alerts for fictitious computers","pt":"Alertas ativos de computadores fictícios"} }
    ],
    imageAlt: { en: "PC monitoring dashboard in demonstration mode", pt: "Painel de monitoramento de PCs em modo demonstração" },
    title: { en: 'PC Monitoring', pt: 'Monitoramento de PCs' },
    description: {
      en: "Internal tool for the IT team to follow the health of the company's computers through a Windows agent and a web dashboard.",
      pt: "Ferramenta interna para a TI acompanhar a saúde dos computadores da empresa por meio de um agente Windows e um painel web."
    },
    longDescription: {
      en: "A Python agent reports processor, memory, disk and network data to a Flask API, which raises alerts and feeds a dashboard organized by department. The agent gained a one-click installer, supervised auto-update with staged rollout and corporate usage policies. The project was developed in a collaborative repository.",
      pt: "Um agente Python envia dados de processador, memória, disco e rede para uma API Flask, que gera alertas e alimenta um painel organizado por setor. O agente ganhou instalador de um clique, atualização automática supervisionada com liberação gradual e políticas corporativas de uso. O projeto foi desenvolvido em um repositório colaborativo."
    },
    coverLabel: { en: 'Agent → Telemetry → Alerts', pt: 'Agente → Telemetria → Alertas' },
    technologies: ['Python', 'Flask', 'PostgreSQL', 'JavaScript', 'Docker', 'Railway'],
    coreTechnologies: ['Python', 'Flask', 'PostgreSQL', 'Docker'],
    categoryLabel: { en: 'IT Operations', pt: 'Operação de TI' },
    category: 'Infrastructure', kind: 'professional', featured: true,
    myRole: { en: 'Development of the agent, API and dashboard, and deployment', pt: 'Desenvolvimento do agente, da API e do painel, e deploy' },
    highlights: {
      en: ["Authenticated telemetry ingestion with alerts and configurable retention.","Windows installer, scheduled service and canary rollout of new agent versions.","Agent releases stored in object storage and delivered through signed URLs."],
      pt: ["Ingestão autenticada de telemetria com alertas e retenção configurável.","Instalador Windows, serviço agendado e liberação gradual de novas versões do agente.","Versões do agente em armazenamento de objetos, entregues por URLs assinadas."]
    },
    challenges: {
      en: "Spot failing machines early across departments without visiting each one.",
      pt: "Identificar cedo máquinas com problema em vários setores sem precisar ir até cada uma."
    }
  },
  {
    id: 'gvv-parana', slug: 'gvv-parana',
    image: '/images/projects/gvv-parana.webp',
    imageAlt: { en: 'GVV Paraná storefront homepage presenting sofas, mattresses and the shopping cart', pt: 'Página inicial da loja GVV Paraná com sofás, colchões e carrinho de compras' },
    title: { en: 'GVV Paraná', pt: 'GVV Paraná' },
    description: {
      en: 'An online store for sofas and mattresses with a product catalog, cart, Mercado Pago checkout and an admin panel for products, stock and orders.',
      pt: 'Loja online de sofás e colchões com catálogo de produtos, carrinho, checkout com Mercado Pago e painel administrativo de produtos, estoque e pedidos.'
    },
    longDescription: {
      en: 'A full-stack e-commerce for GVV Paraná, a sofa and mattress store in Douradina, Paraná. The storefront offers a filterable catalog, product pages, cart and checkout. Payments go through Mercado Pago, and its webhooks are verified by signature before an order is updated. An admin area manages products, variants, stock and orders. Data lives in PostgreSQL through Prisma, product images are managed in the admin, it publishes a Google Merchant product feed, and the database is backed up to Amazon S3 by an automated GitHub Actions pipeline.',
      pt: 'E-commerce full stack para a GVV Paraná, loja de sofás e colchões em Douradina, Paraná. A vitrine oferece catálogo com filtros, páginas de produto, carrinho e checkout. Os pagamentos passam pelo Mercado Pago, e os webhooks são verificados por assinatura antes de atualizar o pedido. Uma área administrativa gerencia produtos, variantes, estoque e pedidos. Os dados ficam no PostgreSQL via Prisma, as imagens são gerenciadas no painel, há um feed de produtos para o Google Merchant, e o banco tem backup automatizado para o Amazon S3 com GitHub Actions.'
    },
    coverLabel: { en: 'Catalog → Checkout → Orders', pt: 'Catálogo → Checkout → Pedidos' },
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'Supabase Storage', 'Mercado Pago', 'AWS S3', 'GitHub Actions', 'Vitest'],
    coreTechnologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Mercado Pago', 'AWS S3'],
    categoryLabel: { en: 'E-commerce', pt: 'E-commerce' },
    category: 'E-commerce', kind: 'professional', source: 'private', featured: false,
    myRole: { en: 'Full-stack development, payments and infrastructure', pt: 'Desenvolvimento full stack, pagamentos e infraestrutura' },
    highlights: {
      en: ['Checkout with Mercado Pago and signature-verified payment webhooks.', 'Catalog with filters synced to the URL, product variants and stock control.', 'Admin sessions with hashed passwords, encrypted HTTP-only cookies and rate limiting.', 'Automated PostgreSQL backups to Amazon S3 through IAM OIDC, with no stored AWS keys.'],
      pt: ['Checkout com Mercado Pago e webhooks de pagamento verificados por assinatura.', 'Catálogo com filtros sincronizados à URL, variantes de produto e controle de estoque.', 'Sessões administrativas com senhas criptografadas, cookies HTTP-only encriptados e limite de tentativas.', 'Backups automatizados do PostgreSQL para o Amazon S3 via IAM OIDC, sem chaves AWS armazenadas.']
    },
    challenges: {
      en: "Connect a small store's purchasing journey to reliable payment confirmation, inventory and order management.",
      pt: 'Conectar a jornada de compra de uma pequena loja a uma confirmação de pagamento confiável e à gestão de estoque e pedidos.'
    }
  },
  {
    id: 'givova-coleta', slug: 'givova-coleta',
    image: '/images/projects/givova-coleta/painel.webp', imageKind: 'demo',
    screens: [
      { src: '/images/projects/givova-coleta/painel.webp', width: 1440, height: 810, title: {"en":"Operations panel","pt":"Painel da operação"}, alt: {"en":"Stock, ready and pending loads, readings of the day and collector devices, with demonstration data","pt":"Estoque, cargas prontas e pendentes, leituras do dia e coletores, com dados de demonstração"} },
      { src: '/images/projects/givova-coleta/cargas.webp', width: 1440, height: 810, title: {"en":"Loads","pt":"Cargas"}, alt: {"en":"Load cards with progress, missing volumes and dispatch action, with demonstration data","pt":"Cartões de carga com progresso, volumes em falta e ação de expedir, com dados de demonstração"} },
      { src: '/images/projects/givova-coleta/estoque.webp', width: 1440, height: 810, title: {"en":"Production stock","pt":"Estoque de produção"}, alt: {"en":"Stock table by product with search and filters, with demonstration products","pt":"Tabela de estoque por produto com busca e filtros, com produtos de demonstração"} },
      { src: '/images/projects/givova-coleta/coletor.webp', width: 1440, height: 810, title: {"en":"Web collector","pt":"Coletor web"}, alt: {"en":"Mobile collector screen ready to scan, with the loads ready to leave","pt":"Tela do coletor no celular pronta para ler, com as cargas prontas para sair"} }
    ],
    imageAlt: { en: "Givova Coleta panel with demonstration stock, loads and collectors", pt: "Painel do Givova Coleta com estoque, cargas e coletores de demonstração" },
    title: { en: 'Givova Coleta', pt: 'Givova Coleta' },
    description: {
      en: "Offline-first barcode collection for stock and load dispatch, running in the browser on Android collectors, phones and desktops, with a FastAPI backend.",
      pt: "Coleta de códigos de barras para estoque e expedição de cargas, com operação offline, no navegador de coletores Android, celulares e computadores, e backend FastAPI."
    },
    longDescription: {
      en: "NF-e XML files define the loads, scans build the stock and administrators dispatch. Every reading is saved on the device before any request and synchronized with an idempotent id, so retries never count twice. The first client was a C# application for Windows CE handhelds; it was later replaced by an installable web collector (PWA) deployed with the Next.js admin panel, on a FastAPI, SQLAlchemy and PostgreSQL backend.",
      pt: "Arquivos XML de NF-e definem as cargas, as leituras formam o estoque e os administradores fazem a expedição. Cada leitura é salva no aparelho antes de qualquer requisição e sincronizada com um identificador idempotente, para que novas tentativas não contem em dobro. O primeiro cliente era uma aplicação C# para coletores Windows CE; depois foi substituído por um coletor web instalável (PWA), publicado junto do painel Next.js, sobre um backend FastAPI, SQLAlchemy e PostgreSQL."
    },
    coverLabel: { en: 'Scan → Persist → Synchronize', pt: 'Coletar → Persistir → Sincronizar' },
    technologies: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'SQLAlchemy', 'Alembic', 'PostgreSQL', 'C#', 'Windows CE'],
    coreTechnologies: ['FastAPI', 'PostgreSQL', 'Next.js', 'C#'],
    categoryLabel: { en: 'Collection Management System', pt: 'Sistema de Gestão de Coletas' },
    category: 'Systems Integration', kind: 'professional', source: 'private', featured: true, status: 'live',
    myRole: { en: 'Client, backend and admin panel development', pt: 'Desenvolvimento do cliente, backend e painel administrativo' },
    highlights: {
      en: ["Offline queue in IndexedDB; nothing is confirmed before being stored on the device.","Idempotent synchronization with a unique scan id enforced by the server.","Keyboard-wedge scanners, camera reading or typing on the same screen.","Migration path from a legacy Windows CE client to the web collector."],
      pt: ["Fila offline em IndexedDB; nada é confirmado antes de ser salvo no aparelho.","Sincronização idempotente com identificador único de leitura garantido pelo servidor.","Leitor físico, câmera ou digitação na mesma tela.","Transição de um cliente Windows CE legado para o coletor web."]
    },
    challenges: {
      en: 'Keep collected data reliable when connectivity is intermittent and the client runs on constrained legacy devices.',
      pt: 'Manter a confiabilidade dos dados com conectividade intermitente e um cliente executado em dispositivos legados com recursos limitados.'
    }
  },
  {
    id: 'vmtech', slug: 'vmtech',
    image: '/images/projects/vmtech/home.webp', imageKind: 'published',
    screens: [
      { src: '/images/projects/vmtech/home.webp', width: 1440, height: 810, title: {"en":"Home","pt":"Página inicial"}, alt: {"en":"Soluções VMTech homepage: custom systems and automations, with an order tracking example","pt":"Página inicial da Soluções VMTech: sistemas e automações sob medida, com um exemplo de acompanhamento de pedido"} },
      { src: '/images/projects/vmtech/demos.webp', width: 1440, height: 810, title: {"en":"Interactive demos","pt":"Demonstrações interativas"}, alt: {"en":"CRM demo with a pipeline of fictitious companies","pt":"Demonstração de CRM com um funil de empresas fictícias"} },
      { src: '/images/projects/vmtech/solutions.webp', width: 1440, height: 810, title: {"en":"Solutions","pt":"Soluções"}, alt: {"en":"List of the five solution areas","pt":"Lista das cinco áreas de solução"} }
    ],
    imageAlt: { en: 'Soluções VMTech homepage', pt: 'Página inicial da Soluções VMTech' },
    title: { en: 'Soluções VMTech', pt: 'Soluções VMTech' },
    description: {
      en: "My own software engineering initiative: a site where small businesses try interactive demos and request a custom system or automation.",
      pt: "Minha iniciativa própria de engenharia de software: um site em que pequenos negócios experimentam demonstrações e pedem um sistema ou automação sob medida."
    },
    longDescription: {
      en: "Soluções VMTech is how I offer digital solutions, with me directly responsible for diagnosis and development. It has six interactive demos with fictitious data (CRM, inventory, finance, orders, automation and support), case studies, a request form stored in a database and a private panel to follow each request. It runs on Cloudflare Workers with the D1 database.",
      pt: "A Soluções VMTech é como ofereço soluções digitais, sendo eu o responsável direto pelo diagnóstico e pelo desenvolvimento. Tem seis demonstrações interativas com dados fictícios (CRM, estoque, financeiro, pedidos, automação e atendimento), estudos de caso, um formulário de solicitação gravado em banco e um painel privado para acompanhar cada pedido. Roda em Cloudflare Workers com o banco D1."
    },
    coverLabel: { en: 'Demo → Request → Follow-up', pt: 'Demonstração → Solicitação → Acompanhamento' },
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers', 'Cloudflare D1', 'Framer Motion'],
    coreTechnologies: ['Next.js', 'TypeScript', 'Cloudflare Workers', 'Cloudflare D1'],
    categoryLabel: { en: 'Digital Solutions', pt: 'Soluções Digitais' },
    category: 'Product', kind: 'personal', source: 'private', featured: true, status: 'live', year: 2026,
    demoUrl: 'https://solucoes.vmtech.workers.dev/',
    myRole: {
      en: "Founder and sole developer: product, design, development and infrastructure",
      pt: "Responsável único: produto, design, desenvolvimento e infraestrutura"
    },
    highlights: {
      en: ["Six interactive demos that run in the browser with fictitious data.","Request form with server validation, spam trap, rate limiting and duplicate protection.","Private panel with filters, status, notes and history, behind signed short-lived sessions and CSRF protection.","Serverless deployment with versioned D1 migrations, in Portuguese and English."],
      pt: ["Seis demonstrações interativas que rodam no navegador com dados fictícios.","Formulário com validação no servidor, armadilha contra spam, limite de envios e proteção contra duplicidade.","Painel privado com filtros, situação, notas e histórico, com sessões assinadas de curta duração e proteção CSRF.","Deploy serverless com migrações D1 versionadas, em português e inglês."]
    },
    challenges: {
      en: "Show a business owner what a custom system would do before any contract, and receive the request safely.",
      pt: "Mostrar ao dono de um negócio o que um sistema sob medida faria antes de qualquer contrato, e receber o pedido com segurança."
    }
  },
  {
    id: 'guessword', slug: 'guessword',
    image: '/images/projects/guessword/dashboard.webp', imageKind: 'demo',
    screens: [
      { src: '/images/projects/guessword/dashboard.webp', width: 1440, height: 810, title: {"en":"Dashboard","pt":"Painel"}, alt: {"en":"GuessWord dashboard with current level, pending reviews and a demonstration account","pt":"Painel do GuessWord com nível atual, revisões pendentes e uma conta de demonstração"} },
      { src: '/images/projects/guessword/study.webp', width: 1440, height: 810, title: {"en":"Study and feedback","pt":"Estudo e retorno"}, alt: {"en":"Exercise feedback with meaning, example sentence and next review date","pt":"Retorno de um exercício com significado, frase de exemplo e data da próxima revisão"} },
      { src: '/images/projects/guessword/vocabulary.webp', width: 1440, height: 810, title: {"en":"Vocabulary","pt":"Vocabulário"}, alt: {"en":"Vocabulary catalog with level and word class filters","pt":"Catálogo de vocabulário com filtros por nível e classe gramatical"} },
      { src: '/images/projects/guessword/progress.webp', width: 1440, height: 810, title: {"en":"Progress","pt":"Progresso"}, alt: {"en":"Progress page with level coverage and study statistics","pt":"Página de progresso com cobertura do nível e estatísticas de estudo"} }
    ],
    imageAlt: { en: 'GuessWord dashboard', pt: 'Painel do GuessWord' },
    title: { en: 'GuessWord', pt: 'GuessWord' },
    description: {
      en: "A vocabulary learning app for Portuguese speakers studying English, with CEFR levels, typed recall and spaced review.",
      pt: "Aplicativo de vocabulário para quem fala português e estuda inglês, com níveis CEFR, resposta digitada e revisão espaçada."
    },
    longDescription: {
      en: "Version 2 rebuilds GuessWord as a study product on Next.js 16. A curated catalog of 1,000 words from A1 to C2 carries pronunciation, translation and examples. The learner types each answer, the server decides what counts as known and when a level unlocks, and schedules the next review. Accounts use Better Auth, and data lives in Neon PostgreSQL through Drizzle ORM. Version 2 is in development; the public deployment still serves version 1, built with a Laravel backend.",
      pt: "A versão 2 reconstrói o GuessWord como um produto de estudo em Next.js 16. Um catálogo curado de 1.000 palavras, do A1 ao C2, traz pronúncia, tradução e exemplos. A pessoa digita cada resposta, o servidor decide o que conta como conhecido e quando um nível é liberado, e agenda a próxima revisão. As contas usam Better Auth e os dados ficam no Neon PostgreSQL via Drizzle ORM. A versão 2 está em desenvolvimento; a publicação atual ainda serve a versão 1, feita com backend Laravel."
    },
    coverLabel: { en: 'Learn → Answer → Review', pt: 'Aprender → Responder → Revisar' },
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Neon', 'Drizzle ORM', 'Better Auth', 'Zod', 'Vitest', 'Playwright'],
    coreTechnologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Better Auth'],
    categoryLabel: { en: 'Language Learning Product', pt: 'Produto de Estudo de Inglês' },
    category: 'EdTech', kind: 'personal', source: 'open', featured: true, status: 'in-progress', year: 2026,
    githubUrl: 'https://github.com/Vituinho/GuessWord/tree/feat/guessword-v2-foundation',
    myRole: { en: 'Product, design and full-stack development', pt: 'Produto, design e desenvolvimento full stack' },
    highlights: {
      en: ["Levels and progress decided on the server: a word is known after two correct answers in a row, and 80% unlocks the next level.","Attempt, progress, review schedule and level updated in one transaction, with idempotent attempts.","Spaced review queue, favorites, private lists and progress analytics aggregated in PostgreSQL.","Rate limits persisted in the database and the user always taken from the session.","Domain tests with Vitest and browser journeys with Playwright."],
      pt: ["Níveis e progresso decididos no servidor: a palavra é conhecida após dois acertos seguidos, e 80% liberam o nível seguinte.","Tentativa, progresso, agenda de revisão e nível atualizados em uma única transação, com tentativas idempotentes.","Fila de revisão espaçada, favoritos, listas privadas e análises de progresso agregadas no PostgreSQL.","Limites de requisição persistidos no banco e usuário sempre obtido da sessão.","Testes de domínio com Vitest e jornadas de navegador com Playwright."]
    },
    challenges: {
      en: "Turn a guessing game into a study routine whose progress can be trusted.",
      pt: "Transformar um jogo de adivinhação em uma rotina de estudo com progresso confiável."
    }
  },
  {
    id: 'keyforge', slug: 'keyforge',
    image: '/images/projects/keyforge.webp',
    imageAlt: { en: 'KeyForge homepage with the headline "Forge your speed. Master every key." and an interactive typing engine', pt: 'Página inicial do KeyForge com o título "Forge your speed. Master every key." e um motor de digitação interativo' },
    title: { en: 'KeyForge', pt: 'KeyForge' },
    description: {
      en: 'An anime-inspired typing game with 1v1 PvP battles over WebSockets, a server-authoritative Node.js backend and a touch-typing academy.',
      pt: 'Jogo de digitação inspirado em animes, com batalhas PvP 1v1 via WebSocket, backend Node.js com servidor autoritativo e uma academia de digitação.'
    },
    longDescription: {
      en: 'KeyForge turns touch-typing practice into a competitive game. In 1v1 battles, a Node.js/Fastify server is the only authority on damage, health and rewards, and both players receive identical word sequences from a shared seed, so no client can cheat by reporting its own results. Players authenticate with Better Auth and play over an authenticated WebSocket connection; progress, skins and statistics persist in PostgreSQL through Prisma. Solo modes, a typing academy with weak-key training and full English/Portuguese support complete the experience. The public demo currently plays as a guest, with progress kept on the device; accounts and online PvP are offline there.',
      pt: 'O KeyForge transforma a prática de digitação em um jogo competitivo. Nas batalhas 1v1, um servidor Node.js/Fastify é a única autoridade sobre dano, vida e recompensas, e os dois jogadores recebem sequências idênticas de palavras a partir de uma semente compartilhada, para que nenhum cliente trapaceie informando os próprios resultados. Os jogadores se autenticam com Better Auth e jogam por uma conexão WebSocket autenticada; progresso, skins e estatísticas ficam no PostgreSQL via Prisma. Modos solo, uma academia de digitação com treino de teclas fracas e suporte completo a inglês e português completam a experiência. A demonstração pública funciona hoje no modo visitante, com o progresso salvo no aparelho; contas e PvP online estão fora do ar nela.'
    },
    coverLabel: { en: 'Type → Battle → Progress', pt: 'Digitar → Batalhar → Evoluir' },
    technologies: ['TypeScript', 'Node.js', 'Fastify', 'WebSocket', 'Better Auth', 'Prisma', 'PostgreSQL', 'Next.js', 'React', 'Tailwind CSS', 'Framer Motion', 'Railway'],
    coreTechnologies: ['TypeScript', 'Node.js', 'Fastify', 'WebSocket', 'PostgreSQL'],
    categoryLabel: { en: 'Realtime Multiplayer Game', pt: 'Jogo Multiplayer em Tempo Real' },
    category: 'Realtime Systems', kind: 'personal', source: 'public', featured: true,
    githubUrl: 'https://github.com/Vituinho/KeyForge', demoUrl: 'https://key-forge-khaki.vercel.app',
    myRole: { en: 'Full-stack development and realtime backend', pt: 'Desenvolvimento full stack e backend em tempo real' },
    highlights: {
      en: ['Server-authoritative combat: clients never report damage or winners.', 'Deterministic, seed-synchronized word sequences for fair matches.', 'Anti-cheat checks with monotonic progress, seed validation and WPM limits.', 'Matchmaking queue, private rooms and a 15-second reconnection grace period.'],
      pt: ['Combate com servidor autoritativo: clientes nunca informam dano ou vencedor.', 'Sequências de palavras determinísticas, sincronizadas por semente, para partidas justas.', 'Antitrapaça com progresso monotônico, validação da semente e limite de WPM.', 'Fila de matchmaking, salas privadas e 15 segundos de tolerância para reconexão.']
    },
    challenges: {
      en: 'Keep a fast-paced realtime match fair and in sync when the network is unreliable and clients cannot be trusted.',
      pt: 'Manter uma partida rápida em tempo real justa e sincronizada mesmo com rede instável e clientes que não são confiáveis.'
    }
  },
  {
    id: 'je-parle-francais', slug: 'je-parle-francais',
    image: '/images/projects/je-parle-francais.webp',
    imageAlt: { en: 'Je Parle Français homepage: "Francês para a vida real." beside a tutor correction of a French sentence', pt: 'Página inicial do Je Parle Français: "Francês para a vida real." ao lado de uma correção do tutor em uma frase em francês' },
    title: { en: 'Je Parle Français', pt: 'Je Parle Français' },
    description: {
      en: 'A French-learning platform for Brazilians preparing to study, work or live in Canada or France, with adaptive placement, personalized daily plans and an AI tutor.',
      pt: 'Plataforma de francês para brasileiros que vão estudar, trabalhar ou morar no Canadá ou na França, com nivelamento adaptativo, planos diários personalizados e um tutor com IA.'
    },
    longDescription: {
      en: 'Je Parle Français teaches French to Brazilian Portuguese speakers from the very beginning, with destination tracks for life in Québec/Canada and in France. An adaptive placement test estimates each skill, and a daily planner builds a personalized 5 to 60 minute session that mixes spaced review (FSRS), new lessons, listening and pronunciation. Learners practice in context through real-life scenarios, from opening a bank account in Québec to renting an apartment in France, and an AI tutor runs roleplays whose corrections flow back into review. The project is in early development: the core learning loop is implemented and tested, while voice tutoring and exam preparation are still experimental.',
      pt: 'O Je Parle Français ensina francês para falantes de português desde o início, com trilhas para viver no Québec/Canadá e na França. Um teste de nivelamento adaptativo estima cada habilidade, e um planejador diário monta uma sessão personalizada de 5 a 60 minutos que combina revisão espaçada (FSRS), novas lições, compreensão oral e pronúncia. O aluno pratica em contexto com situações reais, de abrir uma conta no Québec a alugar um apartamento na França, e um tutor com IA conduz conversas cujas correções voltam para a revisão. O projeto está em desenvolvimento inicial: o ciclo principal de aprendizado está implementado e testado, enquanto o tutor por voz e a preparação para exames ainda são experimentais.'
    },
    coverLabel: { en: 'Place → Practice → Review', pt: 'Nivelar → Praticar → Revisar' },
    tagline: { en: 'French for real life.', pt: 'Francês para a vida real.' },
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Prisma', 'Better Auth', 'Zod', 'Claude API', 'Azure Speech', 'Vitest', 'Playwright'],
    coreTechnologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Claude API'],
    categoryLabel: { en: 'Language Learning Platform', pt: 'Plataforma de Ensino de Idiomas' },
    category: 'EdTech', kind: 'personal', source: 'open', featured: true, status: 'in-progress', year: 2026,
    githubUrl: 'https://github.com/Vituinho/Je-Parle-France',
    myRole: { en: 'Product, full-stack development and learning engines', pt: 'Produto, desenvolvimento full stack e motores de aprendizado' },
    highlights: {
      en: ['Adaptive placement with per-skill level estimates and uncertainty.', 'Personalized daily sessions sized to 5, 15, 30 or 60 minutes.', 'Spaced repetition with FSRS and mastery tracked per skill.', 'Contextual practice in the Vivre au Canada and Vivre en France tracks.', 'AI tutor for roleplays with four correction modes; mistakes return to review.'],
      pt: ['Nivelamento adaptativo com estimativa de nível e incerteza por habilidade.', 'Sessões diárias personalizadas de 5, 15, 30 ou 60 minutos.', 'Repetição espaçada com FSRS e domínio acompanhado por habilidade.', 'Prática contextual nas trilhas Vivre au Canada e Vivre en France.', 'Tutor com IA para conversas, com quatro modos de correção; os erros voltam para a revisão.']
    },
    planned: {
      en: ['Voice conversations with the tutor (experimental).', 'TEF/TCF Canada and DELF/DALF exam practice (experimental).', 'Curriculum beyond B1.1, up to C1.', 'Email verification and password reset.'],
      pt: ['Conversas por voz com o tutor (experimental).', 'Prática para os exames TEF/TCF Canada e DELF/DALF (experimental).', 'Currículo além do B1.1, até o C1.', 'Verificação de e-mail e redefinição de senha.']
    },
    challenges: {
      en: 'Help Brazilians reach usable French for a move abroad by spending study time where it matters most, instead of following a fixed course.',
      pt: 'Ajudar brasileiros a chegar a um francês útil para morar fora, usando o tempo de estudo onde ele mais importa em vez de seguir um curso fixo.'
    }
  },
  {
    id: 'trippath', slug: 'trippath',
    title: { en: 'TripPath', pt: 'TripPath' },
    description: {
      en: "Travel discovery and planning with itineraries, budget estimates and trip comparison.",
      pt: "Descoberta e planejamento de viagens com roteiros, estimativa de orçamento e comparação."
    },
    longDescription: {
      en: "A planner over a catalog of cities, attractions and routes, where one cost engine serves itineraries, budget finder, optimization and comparison. Trips autosave to PostgreSQL through Prisma, with costs recalculated on the server, live exchange rates and interactive maps. Prices are estimates, not reservations.",
      pt: "Um planejador sobre um catálogo de cidades, atrações e rotas, em que um único motor de custos atende roteiros, busca por orçamento, otimização e comparação. As viagens são salvas automaticamente no PostgreSQL via Prisma, com custos recalculados no servidor, câmbio atualizado e mapas interativos. Os preços são estimativas, não reservas."
    },
    coverLabel: { en: 'Discover → Plan → Compare', pt: 'Descobrir → Planejar → Comparar' },
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Zod'],
    categoryLabel: { en: 'Full-stack Web App', pt: 'Aplicação Web Full Stack' },
    category: 'Full Stack', kind: 'personal', source: 'open', featured: false, status: 'completed', year: 2026,
    githubUrl: 'https://github.com/Vituinho/TripPath',
    myRole: { en: 'Full-stack development', pt: 'Desenvolvimento full stack' },
    highlights: {
      en: ["One cost engine shared by every planning view.","Server-side recalculation and protection against older revisions overwriting newer ones.","External providers behind interfaces with timeouts and offline fallback."],
      pt: ["Um único motor de custos para todas as telas de planejamento.","Recálculo no servidor e proteção para que revisões antigas não sobrescrevam as novas.","Provedores externos atrás de interfaces com tempo limite e alternativa local."]
    },
    challenges: {
      en: "Keep estimates consistent across several ways of planning the same trip.",
      pt: "Manter as estimativas consistentes entre várias formas de planejar a mesma viagem."
    }
  },
  {
    id: 'eventhub', slug: 'eventhub',
    title: { en: 'EventHub', pt: 'EventHub' },
    description: {
      en: 'An early full-stack milestone built with PHP and MySQL.',
      pt: 'Um marco inicial de desenvolvimento full stack construído com PHP e MySQL.'
    },
    longDescription: {
      en: 'My first complete full-stack web project, connecting PHP, HTML, CSS and JavaScript to MySQL. It established a foundation in application organization, frontend/backend communication and web security.',
      pt: 'Meu primeiro projeto web full stack completo, conectando PHP, HTML, CSS e JavaScript ao MySQL. Estabeleceu uma base em organização de aplicações, comunicação entre frontend e backend e segurança web.'
    },
    image: '/images/projects/eventhub.jpg',
    imageAlt: { en: 'EventHub homepage with featured events', pt: 'Página inicial do EventHub com eventos em destaque' },
    technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    categoryLabel: { en: 'Full-stack Web App', pt: 'Aplicação Web Full Stack' },
    category: 'Full Stack', kind: 'personal', source: 'public',
    githubUrl: 'https://github.com/Vituinho/EventHub',
    featured: false, status: 'completed', year: 2025,
    myRole: { en: 'Full Stack Developer', pt: 'Desenvolvedor Full Stack' },
    highlights: {
      en: ['Complete PHP and MySQL application.', 'Frontend/backend integration.', 'Foundations in code organization and web security.'],
      pt: ['Aplicação completa em PHP e MySQL.', 'Integração entre frontend e backend.', 'Fundamentos de organização de código e segurança web.']
    },
    challenges: {
      en: 'Connect frontend and backend securely while keeping the code organized.',
      pt: 'Conectar frontend e backend com segurança e manter o código organizado.'
    }
  }
];
