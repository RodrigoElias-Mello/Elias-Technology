export type Lang = "pt" | "en" | "es"

export const languages: { code: Lang; label: string; flag: string }[] = [
  { code: "pt", label: "PT", flag: "Português" },
  { code: "en", label: "EN", flag: "English" },
  { code: "es", label: "ES", flag: "Español" },
]

export const defaultLang: Lang = "pt"

type NavItem = { label: string; href: string }
type Service = { id: string; name: string; desc: string; problem: string; benefit: string }
type CaseItem = {
  id: string
  name: string
  category: string
  tag: string
  problem: string
  strategy: string
  solution: string
  delivery: string
  tech: string[]
  image?: string
  imageAlt?: string
  link?: string
}

export type PrivacyContent = {
  title: string
  intro: string
  updated: string
  sections: { title: string; body: string }[]
  consentLabel: string
  linkLabel: string
  errorConsent: string
  errorRate: string
}
type Step = { n: string; title: string; desc: string }
type Faq = { q: string; a: string }
type Diff = { title: string; desc: string }

export type Dict = {
  nav: NavItem[]
  navCta: string
  hero: {
    badge: string
    title: string
    titleAccent: string
    subtitle: string
    ctaPrimary: string
    ctaSecondary: string
    trust: string[]
  }
  authority: {
    kicker: string
    title: string
    subtitle: string
    items: { title: string; desc: string }[]
  }
  services: {
    kicker: string
    title: string
    subtitle: string
    problemLabel: string
    benefitLabel: string
    cta: string
    items: Service[]
  }
  portfolio: {
    kicker: string
    title: string
    subtitle: string
    all: string
    labels: { problem: string; strategy: string; solution: string; delivery: string; tech: string }
    note: string
    cases: CaseItem[]
  }
  differentials: {
    kicker: string
    title: string
    subtitle: string
    items: Diff[]
  }
  methodology: {
    kicker: string
    title: string
    subtitle: string
    steps: Step[]
  }
  howItWorks: {
    kicker: string
    title: string
    subtitle: string
    steps: { title: string; desc: string }[]
  }
  faq: {
    kicker: string
    title: string
    subtitle: string
    items: Faq[]
  }
  founder: {
    kicker: string
    name: string
    role: string
    bio: string[]
    cta: string
  }
  contact: {
    kicker: string
    title: string
    subtitle: string
    form: {
      name: string
      company: string
      whatsapp: string
      email: string
      projectType: string
      projectTypes: string[]
      budget: string
      budgets: string[]
      message: string
      messagePlaceholder: string
      submit: string
      sending: string
      success: string
      errorInvalid: string
      errorContact: string
      errorServer: string
      or: string
      whatsappButton: string
    }
    directTitle: string
    directDesc: string
  }
  footer: {
    tagline: string
    rights: string
    builtWith: string
    nav: string
    contact: string
  }
  privacy: PrivacyContent
  waMessage: string
}

const pt: Dict = {
  nav: [
    { label: "Serviços", href: "#servicos" },
    { label: "Projetos", href: "#projetos" },
    { label: "Processo", href: "#processo" },
    { label: "Sobre", href: "#sobre" },
    { label: "Dúvidas", href: "#faq" },
  ],
  navCta: "Solicitar orçamento",
  hero: {
    badge: "Estúdio de desenvolvimento digital",
    title: "A presença digital que o seu negócio merece,",
    titleAccent: "construída para gerar oportunidades.",
    subtitle:
      "Criamos landing pages, sites e aplicações web que unem design profissional, performance e estratégia — para apresentar o seu negócio com autoridade e transformar visitantes em clientes.",
    ctaPrimary: "Solicitar orçamento",
    ctaSecondary: "Ver projetos",
    trust: ["Design responsivo", "Alta performance", "Acessibilidade", "SEO técnico"],
  },
  authority: {
    kicker: "Por que confiar",
    title: "Não fazemos apenas páginas bonitas. Construímos ferramentas de negócio.",
    subtitle:
      "Cada projeto reúne visão de desenvolvimento e análise de sistemas — entendemos o objetivo por trás do site, não só a aparência.",
    items: [
      { title: "Desenvolvimento moderno", desc: "React, Next.js e TypeScript para sites rápidos, seguros e fáceis de evoluir." },
      { title: "Experiência do usuário", desc: "Interfaces claras e intuitivas que conduzem o visitante até o contato." },
      { title: "Performance real", desc: "Otimização de imagens, carregamento rápido e boas notas em Core Web Vitals." },
      { title: "Acessibilidade", desc: "Boas práticas WCAG para que qualquer pessoa consiga navegar e usar o site." },
    ],
  },
  services: {
    kicker: "Serviços",
    title: "Soluções digitais sob medida para o seu momento",
    subtitle: "Da primeira página à aplicação completa, entregamos a estrutura certa para cada objetivo.",
    problemLabel: "Resolve",
    benefitLabel: "Você ganha",
    cta: "Solicitar orçamento",
    items: [
      {
        id: "landing",
        name: "Landing Pages",
        desc: "Páginas estratégicas focadas em apresentar uma oferta e gerar contatos qualificados.",
        problem: "Campanhas e ofertas que não convertem por falta de uma página objetiva.",
        benefit: "Uma página rápida e persuasiva, pensada para transformar visitas em contatos.",
      },
      {
        id: "institucional",
        name: "Sites Institucionais",
        desc: "Presença digital profissional para empresas que precisam transmitir autoridade.",
        problem: "Uma imagem online frágil que não passa credibilidade para o cliente.",
        benefit: "Um site que posiciona a sua empresa como referência no que faz.",
      },
      {
        id: "comercial",
        name: "Sites Comerciais",
        desc: "Websites projetados para apresentar produtos e serviços e facilitar a decisão de compra.",
        problem: "Produtos e serviços mal apresentados, sem caminho claro até o contato.",
        benefit: "Uma vitrine digital organizada que guia o cliente até a conversão.",
      },
      {
        id: "redesign",
        name: "Redesign",
        desc: "Modernização de sites antigos, melhorando design, usabilidade e experiência.",
        problem: "Um site desatualizado que afasta clientes e prejudica a imagem.",
        benefit: "Uma nova versão moderna, rápida e alinhada à sua marca.",
      },
      {
        id: "ecommerce",
        name: "E-commerce",
        desc: "Lojas virtuais completas para vender produtos online com segurança e boa experiência de compra.",
        problem: "Vender online por canais improvisados, sem controle de catálogo e pagamento.",
        benefit: "Uma loja própria, rápida e otimizada para transformar visitantes em compradores.",
      },
      {
        id: "automacao",
        name: "Automação de Processos",
        desc: "Integrações e fluxos automatizados que eliminam tarefas manuais e repetitivas.",
        problem: "Tempo perdido com processos manuais e ferramentas que não se conversam.",
        benefit: "Rotinas automatizadas que reduzem erros e liberam o seu tempo.",
      },
      {
        id: "web",
        name: "Soluções Web",
        desc: "Aplicações, dashboards e sistemas web personalizados para necessidades específicas.",
        problem: "Processos manuais e ferramentas genéricas que não atendem ao seu fluxo.",
        benefit: "Uma solução sob medida, escalável e integrada ao seu negócio.",
      },
    ],
  },
  portfolio: {
    kicker: "Projetos",
    title: "Cases reais, do problema à entrega",
    subtitle: "Uma seleção de projetos desenvolvidos, com o raciocínio por trás de cada solução.",
    all: "Todos",
    labels: { problem: "Problema", strategy: "Estratégia", solution: "Solução", delivery: "Entrega", tech: "Tecnologias" },
    note: "Projetos autorais desenvolvidos por Rodrigo Elias. Novos cases são adicionados conforme os projetos avançam.",
    cases: [
      {
        id: "sicon",
        name: "SICON",
        category: "web",
        tag: "Solução Web",
        problem: "Administração condominial dependente de planilhas, mensagens dispersas e controles manuais.",
        strategy: "Centralizar a gestão em uma plataforma com acesso autenticado, contas de usuário e fluxos organizados.",
        solution: "Sistema web de gestão condominial com login, criação de conta e área de administração.",
        delivery: "Plataforma publicada, responsiva e pronta para o uso diário de síndicos e administradores.",
        tech: ["Next.js", "React", "TypeScript", "Autenticação"],
        link: "https://sicon-sigc.vercel.app",
      },
      {
        id: "ecoverde",
        name: "EcoVerde",
        category: "comercial",
        tag: "Site Comercial",
        problem: "Tornar soluções sustentáveis, como energia solar, captação de chuva e compostagem, acessíveis para famílias.",
        strategy: "Narrativa leve e visual, com serviços explicados passo a passo e convite para consultoria gratuita.",
        solution: "Site comercial com serviços detalhados, missão, depoimentos e formulário de consultoria.",
        delivery: "Experiência acolhedora e responsiva que transforma interesse em pedidos de consultoria.",
        tech: ["Next.js", "React", "Tailwind CSS"],
        link: "https://eco-verde-ev.vercel.app/",
      },
      {
        id: "electoral",
        name: "Electoral Command Center",
        category: "web",
        tag: "Solução Web",
        problem: "Dados, equipes e indicadores de campanha eleitoral espalhados em ferramentas diferentes.",
        strategy: "Reunir a operação em um centro de comando único, com visão consolidada e acesso controlado.",
        solution: "Plataforma web de comando de campanha, com painéis de acompanhamento e gestão da operação.",
        delivery: "Aplicação centralizada que dá visibilidade e agilidade às decisões da coordenação.",
        tech: ["React", "TypeScript", "Dashboard"],
        link: "https://nova-conversa-plum.vercel.app",
      },
      {
        id: "brasaesabor",
        name: "Brasa & Sabor",
        category: "comercial",
        tag: "Site Comercial",
        problem: "Restaurante sem presença digital própria para apresentar o cardápio e receber pedidos com facilidade.",
        strategy: "Valorizar os pratos com fotografia de destaque e levar o cliente direto ao pedido pelo WhatsApp.",
        solution: "Site de restaurante com cardápio por categorias, destaques da casa, horários, localização e contato.",
        delivery: "Experiência responsiva e apetitosa que transforma visitas em pedidos e reservas.",
        tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        link: "https://restaurantebrasaesabor.vercel.app",
      },
      {
        id: "dvpremium",
        name: "D&V Premium Services",
        category: "comercial",
        tag: "Site Comercial",
        problem: "Uma empresa familiar de limpeza nos EUA precisava transmitir confiança e gerar pedidos de orçamento.",
        strategy: "Design premium e humano, com destaque para os fundadores, as áreas atendidas e um processo simples de contratação.",
        solution: "Site comercial em inglês com serviços, cobertura regional, antes e depois, FAQ e formulário de orçamento.",
        delivery: "Presença digital profissional que leva o visitante até o orçamento ou o WhatsApp.",
        tech: ["Next.js", "React", "Tailwind CSS"],
        link: "https://dvpremiumservices.com",
      },
      {
        id: "lordperrout",
        name: "Lord Perrout Advocacia",
        category: "institucional",
        tag: "Site Institucional",
        problem: "Transmitir seriedade, proximidade e autoridade de um escritório de advocacia.",
        strategy: "Estética sóbria, áreas de atuação claras e um atendimento explicado em etapas.",
        solution: "Site institucional com áreas de atuação (civil, trabalhista, empresarial e previdenciário) e contato direto.",
        delivery: "Presença profissional, responsiva e alinhada ao setor jurídico.",
        tech: ["Next.js", "React", "Tailwind CSS"],
        link: "https://lord-perrout-advocacia.vercel.app",
      },
      {
        id: "feline",
        name: "Feline Care",
        category: "institucional",
        tag: "Site Institucional",
        problem: "Conscientizar sobre cuidados com gatos, adoção responsável e o combate ao abandono.",
        strategy: "Conteúdo educativo organizado em blocos: cuidados, abandono, adoção e veterinárias.",
        solution: "Portal informativo com guia de cuidados, passo a passo de adoção e indicação de clínicas.",
        delivery: "Site responsivo, acolhedor e fácil de navegar em qualquer dispositivo.",
        tech: ["HTML", "CSS", "JavaScript"],
        link: "https://felinecare25.netlify.app/",
      },
      {
        id: "techconsult",
        name: "Tech Consult",
        category: "landing",
        tag: "Landing Page",
        problem: "Pequenas empresas sem estrutura de TI precisavam de um caminho claro para contratar suporte.",
        strategy: "Landing page focada em benefícios, com planos de preço de referência e chamada direta para contato.",
        solution: "Landing page de consultoria de TI com serviços, diferenciais e canais de contato.",
        delivery: "Página rápida e direta, pensada para captação de leads.",
        tech: ["HTML", "CSS", "JavaScript"],
        link: "https://techconsult25.netlify.app/",
      },
    ],
  },
  differentials: {
    kicker: "Diferenciais",
    title: "Por que escolher a Elias Technology",
    subtitle: "Competência técnica traduzida em benefício direto para o seu negócio.",
    items: [
      { title: "Visão de desenvolvimento + análise de sistemas", desc: "Entendemos regras de negócio e objetivos, não apenas o layout." },
      { title: "Foco em experiência do usuário", desc: "Interfaces que reduzem o atrito e conduzem o visitante à ação." },
      { title: "Performance e responsividade", desc: "Sites rápidos e impecáveis do celular ao monitor grande." },
      { title: "Acessibilidade e qualidade técnica", desc: "Código limpo, semântico e preparado para crescer." },
      { title: "Atenção aos detalhes", desc: "Acabamento cuidadoso em cada seção, animação e microinteração." },
      { title: "Comunicação profissional", desc: "Processo claro, do primeiro contato à publicação." },
    ],
  },
  methodology: {
    kicker: "Metodologia",
    title: "Um processo claro do início ao fim",
    subtitle: "Cada etapa foi pensada para que você saiba exatamente o que esperar.",
    steps: [
      { n: "01", title: "Descoberta", desc: "Entendimento do negócio, do público e dos objetivos do projeto." },
      { n: "02", title: "Estratégia", desc: "Definição de estrutura, conteúdo e experiência para converter." },
      { n: "03", title: "Design", desc: "Construção da identidade visual e das interfaces." },
      { n: "04", title: "Desenvolvimento", desc: "Implementação técnica com código limpo e performático." },
      { n: "05", title: "Validação", desc: "Testes em diferentes dispositivos e navegadores." },
      { n: "06", title: "Publicação", desc: "Entrega, publicação e orientação para os próximos passos." },
    ],
  },
  howItWorks: {
    kicker: "Como funciona",
    title: "Contratar é simples e seguro",
    subtitle: "Do primeiro contato ao site no ar, sem complicação.",
    steps: [
      { title: "Você entra em contato", desc: "Pelo formulário ou WhatsApp, conta a sua ideia." },
      { title: "Entendemos seu projeto", desc: "Conversamos sobre objetivos, prazo e escopo." },
      { title: "Definimos a solução", desc: "Apresentamos a proposta e o caminho ideal." },
      { title: "Desenvolvemos", desc: "Criamos o site com acompanhamento em cada etapa." },
      { title: "Você aprova", desc: "Ajustamos os detalhes até ficar do seu jeito." },
      { title: "Publicamos", desc: "Colocamos no ar e orientamos os próximos passos." },
    ],
  },
  faq: {
    kicker: "Dúvidas",
    title: "Perguntas frequentes",
    subtitle: "As respostas para o que costuma surgir antes de começar um projeto.",
    items: [
      { q: "Quanto custa criar um site?", a: "O valor depende do escopo, do número de páginas e das funcionalidades. Após entender o seu projeto, apresento um orçamento personalizado e transparente." },
      { q: "Quanto tempo leva?", a: "O prazo varia conforme a complexidade. Landing pages costumam ser mais rápidas que sites completos ou aplicações. Definimos um cronograma logo no início." },
      { q: "Vocês criam sites para qualquer segmento?", a: "Sim. Já desenvolvi projetos para áreas como advocacia, serviços e tecnologia, e a abordagem se adapta ao seu segmento." },
      { q: "O site funciona no celular?", a: "Sempre. Todo projeto é desenvolvido mobile-first e testado em diversos tamanhos de tela." },
      { q: "O site fica otimizado para o Google?", a: "Sim. Aplico SEO técnico desde o início: estrutura semântica, metadados, performance e boas práticas." },
      { q: "Posso solicitar alterações?", a: "Claro. Ajustes fazem parte do processo até o resultado ficar alinhado ao que você espera." },
      { q: "Vocês fazem manutenção?", a: "Sim, a manutenção pode ser combinada conforme a necessidade do projeto." },
      { q: "Como funciona o pagamento?", a: "As condições são definidas na proposta, de acordo com o escopo do projeto." },
      { q: "Posso contratar somente uma landing page?", a: "Sim. É possível começar com uma única landing page e evoluir depois, se fizer sentido." },
      { q: "O domínio e a hospedagem estão inclusos?", a: "Isso é combinado no orçamento. Posso orientar sobre domínio e hospedagem ou incluí-los conforme a proposta." },
    ],
  },
  founder: {
    kicker: "Sobre",
    name: "Rodrigo Elias",
    role: "Founder · Desenvolvedor Web & Analista de Sistemas",
    bio: [
      "A Elias nasce da união entre desenvolvimento web e análise de sistemas. Por trás da marca está Rodrigo Elias, que combina a criação de interfaces modernas com a compreensão das regras de negócio de cada projeto.",
      "Formado em Análise e Desenvolvimento de Sistemas, com formação técnica complementar, Rodrigo desenvolve projetos com React, Next.js e TypeScript, sempre com foco em performance, acessibilidade e experiência do usuário.",
      "Essa combinação garante sites que não são apenas bonitos: são construídos com propósito, técnica e atenção ao objetivo real do cliente.",
    ],
    cta: "Falar com o Rodrigo",
  },
  contact: {
    kicker: "Contato",
    title: "Vamos conversar sobre o seu projeto",
    subtitle: "Preencha os campos abaixo ou chame no WhatsApp. Respondo com uma proposta personalizada.",
    form: {
      name: "Nome",
      company: "Empresa",
      whatsapp: "WhatsApp",
      email: "E-mail",
      projectType: "Tipo de projeto",
      projectTypes: ["Landing Page", "Site Institucional", "Site Comercial", "E-commerce", "Automação de Processos", "Redesign", "Solução Web", "Ainda não sei"],
      budget: "Faixa de investimento (opcional)",
      budgets: ["Prefiro conversar", "Até R$ 2.000", "R$ 2.000 – R$ 5.000", "R$ 5.000 – R$ 10.000", "Acima de R$ 10.000"],
      message: "Mensagem",
      messagePlaceholder: "Conte um pouco sobre o seu projeto e objetivos...",
      submit: "Enviar mensagem",
      sending: "Enviando...",
      success: "Mensagem recebida! Retorno em até 1 dia útil.",
      errorInvalid: "Confira os campos: nome e mensagem são obrigatórios.",
      errorContact: "Informe um WhatsApp ou e-mail para retorno.",
      errorServer: "Não foi possível enviar agora. Tente pelo WhatsApp.",
      or: "ou",
      whatsappButton: "Enviar pelo WhatsApp",
    },
    directTitle: "Prefere o contato direto?",
    directDesc: "Fale comigo pelos canais abaixo.",
  },
  footer: {
    tagline: "Presença digital que trabalha pelo seu negócio.",
    rights: "Todos os direitos reservados.",
    builtWith: "Desenvolvido com Next.js, React e TypeScript.",
    nav: "Navegação",
    contact: "Contato",
  },
    waMessage: "Olá, Rodrigo! Vi o site da Elias Technology e gostaria de conversar sobre um projeto.",
  privacy: {
    title: "Política de Privacidade",
    intro:
      "Esta política explica como a Elias Technology coleta, usa e protege os seus dados pessoais, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).",
    updated: "Última atualização: outubro de 2026",
    sections: [
      {
        title: "Quais dados coletamos",
        body: "Ao enviar o formulário de contato, coletamos nome, empresa, e-mail, WhatsApp, tipo de projeto, faixa de investimento e a sua mensagem. Também registramos métricas de navegação anônimas (páginas visitadas e cliques em botões), sem cookies de rastreamento e sem armazenar o seu endereço IP.",
      },
      {
        title: "Para que usamos",
        body: "Os dados do formulário são usados exclusivamente para responder ao seu contato e elaborar propostas. As métricas anônimas servem apenas para melhorar o site.",
      },
      {
        title: "Base legal e compartilhamento",
        body: "O tratamento se baseia no seu consentimento e no procedimento preliminar a um contrato. Não vendemos nem compartilhamos os seus dados com terceiros para fins de marketing.",
      },
      {
        title: "Retenção e segurança",
        body: "Os dados ficam armazenados em banco de dados protegido, com acesso restrito à administração, pelo tempo necessário ao atendimento ou até que você solicite a exclusão.",
      },
      {
        title: "Seus direitos",
        body: "Você pode solicitar acesso, correção, portabilidade ou exclusão dos seus dados a qualquer momento pelo e-mail de contato informado no rodapé deste site.",
      },
    ],
    consentLabel: "Concordo com o uso dos meus dados para receber o retorno deste contato, conforme a",
    linkLabel: "Política de Privacidade",
    errorConsent: "Para enviar, confirme que concorda com a Política de Privacidade.",
    errorRate: "Recebemos várias mensagens em pouco tempo. Aguarde alguns minutos ou fale pelo WhatsApp.",
  },
}

const en: Dict = {
  nav: [
    { label: "Services", href: "#servicos" },
    { label: "Work", href: "#projetos" },
    { label: "Process", href: "#processo" },
    { label: "About", href: "#sobre" },
    { label: "FAQ", href: "#faq" },
  ],
  navCta: "Request a quote",
  hero: {
    badge: "Digital development studio",
    title: "The digital presence your business deserves,",
    titleAccent: "built to generate opportunities.",
    subtitle:
      "We build landing pages, websites and web apps that combine professional design, performance and strategy — to present your business with authority and turn visitors into clients.",
    ctaPrimary: "Request a quote",
    ctaSecondary: "See our work",
    trust: ["Responsive design", "High performance", "Accessibility", "Technical SEO"],
  },
  authority: {
    kicker: "Why trust us",
    title: "We don't just build pretty pages. We build business tools.",
    subtitle:
      "Every project combines development skill with systems analysis — we understand the goal behind the website, not just how it looks.",
    items: [
      { title: "Modern development", desc: "React, Next.js and TypeScript for fast, secure sites that are easy to grow." },
      { title: "User experience", desc: "Clear, intuitive interfaces that guide the visitor toward getting in touch." },
      { title: "Real performance", desc: "Image optimization, fast loading and strong Core Web Vitals scores." },
      { title: "Accessibility", desc: "WCAG best practices so anyone can navigate and use the site." },
    ],
  },
  services: {
    kicker: "Services",
    title: "Tailored digital solutions for your stage",
    subtitle: "From the first page to a full application, we deliver the right structure for each goal.",
    problemLabel: "Solves",
    benefitLabel: "You get",
    cta: "Request a quote",
    items: [
      {
        id: "landing",
        name: "Landing Pages",
        desc: "Strategic pages focused on presenting an offer and generating qualified leads.",
        problem: "Campaigns and offers that don't convert due to the lack of a focused page.",
        benefit: "A fast, persuasive page designed to turn visits into leads.",
      },
      {
        id: "institucional",
        name: "Institutional Sites",
        desc: "Professional digital presence for companies that need to convey authority.",
        problem: "A weak online image that fails to build credibility with clients.",
        benefit: "A website that positions your company as a reference in its field.",
      },
      {
        id: "comercial",
        name: "Commercial Sites",
        desc: "Websites designed to showcase products and services and ease the buying decision.",
        problem: "Poorly presented products and services with no clear path to contact.",
        benefit: "An organized digital storefront that guides clients to conversion.",
      },
      {
        id: "redesign",
        name: "Redesign",
        desc: "Modernizing old websites, improving design, usability and experience.",
        problem: "An outdated site that drives clients away and hurts your image.",
        benefit: "A new modern, fast version aligned with your brand.",
      },
      {
        id: "ecommerce",
        name: "E-commerce",
        desc: "Complete online stores to sell products securely with a great buying experience.",
        problem: "Selling online through improvised channels, with no control over catalog and payment.",
        benefit: "Your own fast store, optimized to turn visitors into buyers.",
      },
      {
        id: "automacao",
        name: "Process Automation",
        desc: "Integrations and automated flows that remove manual, repetitive tasks.",
        problem: "Time lost on manual processes and tools that don't talk to each other.",
        benefit: "Automated routines that reduce errors and free up your time.",
      },
      {
        id: "web",
        name: "Web Solutions",
        desc: "Custom applications, dashboards and web systems for specific needs.",
        problem: "Manual processes and generic tools that don't fit your workflow.",
        benefit: "A tailored, scalable solution integrated with your business.",
      },
    ],
  },
  portfolio: {
    kicker: "Work",
    title: "Real cases, from problem to delivery",
    subtitle: "A selection of delivered projects, with the reasoning behind each solution.",
    all: "All",
    labels: { problem: "Problem", strategy: "Strategy", solution: "Solution", delivery: "Delivery", tech: "Tech" },
    note: "Original projects developed by Rodrigo Elias. New cases are added as projects progress.",
    cases: [
      {
        id: "sicon",
        name: "SICON",
        category: "web",
        tag: "Web Solution",
        problem: "Condo administration relying on spreadsheets, scattered messages and manual controls.",
        strategy: "Centralize management in a platform with authenticated access, user accounts and organized workflows.",
        solution: "Condo management web system with sign-in, account creation and an administration area.",
        delivery: "A live, responsive platform ready for the daily use of property managers.",
        tech: ["Next.js", "React", "TypeScript", "Authentication"],
        link: "https://sicon-sigc.vercel.app",
      },
      {
        id: "ecoverde",
        name: "EcoVerde",
        category: "comercial",
        tag: "Commercial Site",
        problem: "Make sustainable solutions such as solar energy, rainwater harvesting and composting accessible to families.",
        strategy: "A light, visual narrative with services explained step by step and an invitation to a free consultation.",
        solution: "Commercial site with detailed services, mission, testimonials and a consultation form.",
        delivery: "A welcoming, responsive experience that turns interest into consultation requests.",
        tech: ["Next.js", "React", "Tailwind CSS"],
        link: "https://eco-verde-ev.vercel.app/",
      },
      {
        id: "electoral",
        name: "Electoral Command Center",
        category: "web",
        tag: "Web Solution",
        problem: "Election campaign data, teams and metrics scattered across different tools.",
        strategy: "Bring the operation into a single command center with a consolidated view and controlled access.",
        solution: "Campaign command web platform with tracking panels and operations management.",
        delivery: "A centralized application that gives coordinators visibility and faster decisions.",
        tech: ["React", "TypeScript", "Dashboard"],
        link: "https://nova-conversa-plum.vercel.app",
      },
      {
        id: "brasaesabor",
        name: "Brasa & Sabor",
        category: "comercial",
        tag: "Commercial Site",
        problem: "A restaurant without its own digital presence to showcase the menu and take orders easily.",
        strategy: "Highlight the dishes with standout photography and lead customers straight to ordering via WhatsApp.",
        solution: "Restaurant website with a categorized menu, house highlights, opening hours, location and contact.",
        delivery: "A responsive, appetizing experience that turns visits into orders and reservations.",
        tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        link: "https://restaurantebrasaesabor.vercel.app",
      },
      {
        id: "dvpremium",
        name: "D&V Premium Services",
        category: "comercial",
        tag: "Commercial Site",
        problem: "A family-owned US cleaning company needed to build trust and generate quote requests.",
        strategy: "Premium, human design highlighting the founders, service areas and a simple booking process.",
        solution: "English commercial site with services, regional coverage, before and after, FAQ and a quote form.",
        delivery: "A professional digital presence that leads visitors to a quote or WhatsApp.",
        tech: ["Next.js", "React", "Tailwind CSS"],
        link: "https://dvpremiumservices.com",
      },
      {
        id: "lordperrout",
        name: "Lord Perrout Advocacia",
        category: "institucional",
        tag: "Institutional Site",
        problem: "Convey the seriousness, closeness and authority of a law firm.",
        strategy: "Sober aesthetic, clear practice areas and a client process explained in stages.",
        solution: "Institutional site with practice areas (civil, labor, corporate and social security) and direct contact.",
        delivery: "A professional, responsive presence aligned with the legal sector.",
        tech: ["Next.js", "React", "Tailwind CSS"],
        link: "https://lord-perrout-advocacia.vercel.app",
      },
      {
        id: "feline",
        name: "Feline Care",
        category: "institucional",
        tag: "Institutional Site",
        problem: "Raise awareness about cat care, responsible adoption and fighting abandonment.",
        strategy: "Educational content organized in blocks: care, abandonment, adoption and veterinarians.",
        solution: "Informational portal with a care guide, adoption steps and clinic recommendations.",
        delivery: "A responsive, welcoming site that is easy to navigate on any device.",
        tech: ["HTML", "CSS", "JavaScript"],
        link: "https://felinecare25.netlify.app/",
      },
      {
        id: "techconsult",
        name: "Tech Consult",
        category: "landing",
        tag: "Landing Page",
        problem: "Small businesses without IT staff needed a clear path to hire support.",
        strategy: "A benefit-focused landing page with reference pricing plans and a direct call to contact.",
        solution: "IT consulting landing page with services, differentiators and contact channels.",
        delivery: "A fast, direct page designed for lead capture.",
        tech: ["HTML", "CSS", "JavaScript"],
        link: "https://techconsult25.netlify.app/",
      },
    ],
  },
  differentials: {
    kicker: "Differentials",
    title: "Why choose Elias Technology",
    subtitle: "Technical skill translated into a direct benefit for your business.",
    items: [
      { title: "Development + systems analysis", desc: "We understand business rules and goals, not just the layout." },
      { title: "User experience focus", desc: "Interfaces that reduce friction and guide the visitor to act." },
      { title: "Performance and responsiveness", desc: "Fast, flawless sites from phone to large monitor." },
      { title: "Accessibility and technical quality", desc: "Clean, semantic code ready to grow." },
      { title: "Attention to detail", desc: "Careful finishing in every section, animation and micro-interaction." },
      { title: "Professional communication", desc: "A clear process from first contact to launch." },
    ],
  },
  methodology: {
    kicker: "Methodology",
    title: "A clear process from start to finish",
    subtitle: "Every step is designed so you know exactly what to expect.",
    steps: [
      { n: "01", title: "Discovery", desc: "Understanding the business, audience and project goals." },
      { n: "02", title: "Strategy", desc: "Defining structure, content and experience to convert." },
      { n: "03", title: "Design", desc: "Building the visual identity and interfaces." },
      { n: "04", title: "Development", desc: "Technical implementation with clean, performant code." },
      { n: "05", title: "Validation", desc: "Testing across different devices and browsers." },
      { n: "06", title: "Launch", desc: "Delivery, publishing and guidance on next steps." },
    ],
  },
  howItWorks: {
    kicker: "How it works",
    title: "Hiring is simple and safe",
    subtitle: "From first contact to a live site, with no hassle.",
    steps: [
      { title: "You get in touch", desc: "Via the form or WhatsApp, you share your idea." },
      { title: "We understand your project", desc: "We talk about goals, timeline and scope." },
      { title: "We define the solution", desc: "We present the proposal and the ideal path." },
      { title: "We build", desc: "We create the site with follow-up at every step." },
      { title: "You approve", desc: "We refine the details until it's just right." },
      { title: "We launch", desc: "We put it live and guide the next steps." },
    ],
  },
  faq: {
    kicker: "FAQ",
    title: "Frequently asked questions",
    subtitle: "Answers to what usually comes up before starting a project.",
    items: [
      { q: "How much does a website cost?", a: "It depends on scope, number of pages and features. After understanding your project, I present a personalized, transparent quote." },
      { q: "How long does it take?", a: "The timeline varies with complexity. Landing pages are usually faster than full sites or applications. We set a schedule right at the start." },
      { q: "Do you build sites for any industry?", a: "Yes. I've developed projects for areas like law, services and technology, and the approach adapts to your segment." },
      { q: "Does the site work on mobile?", a: "Always. Every project is developed mobile-first and tested across many screen sizes." },
      { q: "Is the site optimized for Google?", a: "Yes. I apply technical SEO from the start: semantic structure, metadata, performance and best practices." },
      { q: "Can I request changes?", a: "Of course. Adjustments are part of the process until the result matches your expectations." },
      { q: "Do you offer maintenance?", a: "Yes, maintenance can be arranged according to the project's needs." },
      { q: "How does payment work?", a: "Terms are defined in the proposal, according to the project scope." },
      { q: "Can I hire just a landing page?", a: "Yes. You can start with a single landing page and expand later if it makes sense." },
      { q: "Are domain and hosting included?", a: "That's arranged in the quote. I can advise on domain and hosting or include them as part of the proposal." },
    ],
  },
  founder: {
    kicker: "About",
    name: "Rodrigo Elias",
    role: "Founder · Web Developer & Systems Analyst",
    bio: [
      "Elias is born from the union of web development and systems analysis. Behind the brand is Rodrigo Elias, who combines building modern interfaces with understanding the business rules of each project.",
      "With a degree in Systems Analysis and Development and complementary technical training, Rodrigo builds projects with React, Next.js and TypeScript, always focused on performance, accessibility and user experience.",
      "This combination ensures websites that aren't just beautiful: they're built with purpose, craft and attention to the client's real goal.",
    ],
    cta: "Talk to Rodrigo",
  },
  contact: {
    kicker: "Contact",
    title: "Let's talk about your project",
    subtitle: "Fill in the fields below or reach out on WhatsApp. I'll reply with a personalized proposal.",
    form: {
      name: "Name",
      company: "Company",
      whatsapp: "WhatsApp",
      email: "Email",
      projectType: "Project type",
      projectTypes: ["Landing Page", "Institutional Site", "Commercial Site", "E-commerce", "Process Automation", "Redesign", "Web Solution", "Not sure yet"],
      budget: "Investment range (optional)",
      budgets: ["I'd rather talk", "Up to $500", "$500 – $1,500", "$1,500 – $3,000", "Above $3,000"],
      message: "Message",
      messagePlaceholder: "Tell me a bit about your project and goals...",
      submit: "Send message",
      sending: "Sending...",
      success: "Message received! I'll reply within 1 business day.",
      errorInvalid: "Please check the fields: name and message are required.",
      errorContact: "Please provide a WhatsApp number or email so I can reply.",
      errorServer: "Couldn't send right now. Please try WhatsApp.",
      or: "or",
      whatsappButton: "Send via WhatsApp",
    },
    directTitle: "Prefer direct contact?",
    directDesc: "Reach me through the channels below.",
  },
  footer: {
    tagline: "Digital presence that works for your business.",
    rights: "All rights reserved.",
    builtWith: "Built with Next.js, React and TypeScript.",
    nav: "Navigation",
    contact: "Contact",
  },
    waMessage: "Hi, Rodrigo! I saw the Elias Technology website and I'd like to talk about a project.",
  privacy: {
    title: "Privacy Policy",
    intro:
      "This policy explains how Elias Technology collects, uses and protects your personal data, in accordance with the Brazilian General Data Protection Law (LGPD).",
    updated: "Last updated: October 2026",
    sections: [
      {
        title: "Data we collect",
        body: "When you submit the contact form, we collect your name, company, e-mail, WhatsApp, project type, budget range and message. We also record anonymous browsing metrics (pages visited and button clicks), without tracking cookies and without storing your IP address.",
      },
      {
        title: "How we use it",
        body: "Form data is used exclusively to reply to your request and prepare proposals. Anonymous metrics are only used to improve the website.",
      },
      {
        title: "Legal basis and sharing",
        body: "Processing is based on your consent and on pre-contractual steps. We never sell or share your data with third parties for marketing purposes.",
      },
      {
        title: "Retention and security",
        body: "Data is stored in a protected database with access restricted to administrators, for as long as needed to serve you or until you request deletion.",
      },
      {
        title: "Your rights",
        body: "You may request access, correction, portability or deletion of your data at any time through the contact e-mail shown in the footer of this website.",
      },
    ],
    consentLabel: "I agree to the use of my data to receive a reply to this request, as described in the",
    linkLabel: "Privacy Policy",
    errorConsent: "To send, please confirm you agree to the Privacy Policy.",
    errorRate: "We received several messages in a short time. Please wait a few minutes or reach us on WhatsApp.",
  },
}

const es: Dict = {
  nav: [
    { label: "Servicios", href: "#servicos" },
    { label: "Proyectos", href: "#projetos" },
    { label: "Proceso", href: "#processo" },
    { label: "Acerca", href: "#sobre" },
    { label: "Preguntas", href: "#faq" },
  ],
  navCta: "Solicitar presupuesto",
  hero: {
    badge: "Estudio de desarrollo digital",
    title: "La presencia digital que tu negocio merece,",
    titleAccent: "creada para generar oportunidades.",
    subtitle:
      "Creamos landing pages, sitios y aplicaciones web que unen diseño profesional, rendimiento y estrategia — para presentar tu negocio con autoridad y convertir visitantes en clientes.",
    ctaPrimary: "Solicitar presupuesto",
    ctaSecondary: "Ver proyectos",
    trust: ["Diseño responsive", "Alto rendimiento", "Accesibilidad", "SEO técnico"],
  },
  authority: {
    kicker: "Por qué confiar",
    title: "No hacemos solo páginas bonitas. Creamos herramientas de negocio.",
    subtitle:
      "Cada proyecto reúne visión de desarrollo y análisis de sistemas — entendemos el objetivo detrás del sitio, no solo su apariencia.",
    items: [
      { title: "Desarrollo moderno", desc: "React, Next.js y TypeScript para sitios rápidos, seguros y fáciles de evolucionar." },
      { title: "Experiencia de usuario", desc: "Interfaces claras e intuitivas que guían al visitante hacia el contacto." },
      { title: "Rendimiento real", desc: "Optimización de imágenes, carga rápida y buenas notas en Core Web Vitals." },
      { title: "Accesibilidad", desc: "Buenas prácticas WCAG para que cualquier persona pueda navegar y usar el sitio." },
    ],
  },
  services: {
    kicker: "Servicios",
    title: "Soluciones digitales a medida para tu momento",
    subtitle: "De la primera página a la aplicación completa, entregamos la estructura correcta para cada objetivo.",
    problemLabel: "Resuelve",
    benefitLabel: "Obtienes",
    cta: "Solicitar presupuesto",
    items: [
      {
        id: "landing",
        name: "Landing Pages",
        desc: "Páginas estratégicas enfocadas en presentar una oferta y generar contactos calificados.",
        problem: "Campañas y ofertas que no convierten por falta de una página objetiva.",
        benefit: "Una página rápida y persuasiva, pensada para convertir visitas en contactos.",
      },
      {
        id: "institucional",
        name: "Sitios Institucionales",
        desc: "Presencia digital profesional para empresas que necesitan transmitir autoridad.",
        problem: "Una imagen online débil que no transmite credibilidad al cliente.",
        benefit: "Un sitio que posiciona a tu empresa como referencia en lo que hace.",
      },
      {
        id: "comercial",
        name: "Sitios Comerciales",
        desc: "Sitios web diseñados para presentar productos y servicios y facilitar la decisión de compra.",
        problem: "Productos y servicios mal presentados, sin un camino claro hacia el contacto.",
        benefit: "Un escaparate digital organizado que guía al cliente hacia la conversión.",
      },
      {
        id: "redesign",
        name: "Rediseño",
        desc: "Modernización de sitios antiguos, mejorando diseño, usabilidad y experiencia.",
        problem: "Un sitio desactualizado que aleja a los clientes y perjudica la imagen.",
        benefit: "Una nueva versión moderna, rápida y alineada con tu marca.",
      },
      {
        id: "ecommerce",
        name: "E-commerce",
        desc: "Tiendas online completas para vender productos de forma segura con una buena experiencia de compra.",
        problem: "Vender online por canales improvisados, sin control de catálogo y pago.",
        benefit: "Una tienda propia, rápida y optimizada para convertir visitantes en compradores.",
      },
      {
        id: "automacao",
        name: "Automatización de Procesos",
        desc: "Integraciones y flujos automatizados que eliminan tareas manuales y repetitivas.",
        problem: "Tiempo perdido en procesos manuales y herramientas que no se comunican.",
        benefit: "Rutinas automatizadas que reducen errores y liberan tu tiempo.",
      },
      {
        id: "web",
        name: "Soluciones Web",
        desc: "Aplicaciones, dashboards y sistemas web personalizados para necesidades específicas.",
        problem: "Procesos manuales y herramientas genéricas que no se ajustan a tu flujo.",
        benefit: "Una solución a medida, escalable e integrada a tu negocio.",
      },
    ],
  },
  portfolio: {
    kicker: "Proyectos",
    title: "Casos reales, del problema a la entrega",
    subtitle: "Una selección de proyectos desarrollados, con el razonamiento detrás de cada solución.",
    all: "Todos",
    labels: { problem: "Problema", strategy: "Estrategia", solution: "Solución", delivery: "Entrega", tech: "Tecnologías" },
    note: "Proyectos propios desarrollados por Rodrigo Elias. Se agregan nuevos casos a medida que los proyectos avanzan.",
    cases: [
      {
        id: "sicon",
        name: "SICON",
        category: "web",
        tag: "Solución Web",
        problem: "Administración de condominios dependiente de hojas de cálculo, mensajes dispersos y controles manuales.",
        strategy: "Centralizar la gestión en una plataforma con acceso autenticado, cuentas de usuario y flujos organizados.",
        solution: "Sistema web de gestión de condominios con inicio de sesión, creación de cuenta y área de administración.",
        delivery: "Plataforma publicada, responsive y lista para el uso diario de administradores.",
        tech: ["Next.js", "React", "TypeScript", "Autenticación"],
        link: "https://sicon-sigc.vercel.app",
      },
      {
        id: "ecoverde",
        name: "EcoVerde",
        category: "comercial",
        tag: "Sitio Comercial",
        problem: "Hacer accesibles a las familias soluciones sostenibles como energía solar, captación de lluvia y compostaje.",
        strategy: "Narrativa ligera y visual, con servicios explicados paso a paso e invitación a una consultoría gratuita.",
        solution: "Sitio comercial con servicios detallados, misión, testimonios y formulario de consultoría.",
        delivery: "Experiencia cálida y responsive que convierte el interés en solicitudes de consultoría.",
        tech: ["Next.js", "React", "Tailwind CSS"],
        link: "https://eco-verde-ev.vercel.app/",
      },
      {
        id: "electoral",
        name: "Electoral Command Center",
        category: "web",
        tag: "Solución Web",
        problem: "Datos, equipos e indicadores de campaña electoral dispersos en herramientas distintas.",
        strategy: "Reunir la operación en un único centro de mando, con visión consolidada y acceso controlado.",
        solution: "Plataforma web de mando de campaña, con paneles de seguimiento y gestión de la operación.",
        delivery: "Aplicación centralizada que da visibilidad y agilidad a las decisiones de la coordinación.",
        tech: ["React", "TypeScript", "Dashboard"],
        link: "https://nova-conversa-plum.vercel.app",
      },
      {
        id: "brasaesabor",
        name: "Brasa & Sabor",
        category: "comercial",
        tag: "Sitio Comercial",
        problem: "Restaurante sin presencia digital propia para presentar el menú y recibir pedidos con facilidad.",
        strategy: "Destacar los platos con fotografía protagonista y llevar al cliente directo al pedido por WhatsApp.",
        solution: "Sitio de restaurante con menú por categorías, destacados de la casa, horarios, ubicación y contacto.",
        delivery: "Experiencia responsiva y apetitosa que convierte visitas en pedidos y reservas.",
        tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        link: "https://restaurantebrasaesabor.vercel.app",
      },
      {
        id: "dvpremium",
        name: "D&V Premium Services",
        category: "comercial",
        tag: "Sitio Comercial",
        problem: "Una empresa familiar de limpieza en EE. UU. necesitaba transmitir confianza y generar solicitudes de presupuesto.",
        strategy: "Diseño premium y humano, destacando a los fundadores, las zonas atendidas y un proceso de contratación simple.",
        solution: "Sitio comercial en inglés con servicios, cobertura regional, antes y después, FAQ y formulario de presupuesto.",
        delivery: "Presencia digital profesional que lleva al visitante al presupuesto o a WhatsApp.",
        tech: ["Next.js", "React", "Tailwind CSS"],
        link: "https://dvpremiumservices.com",
      },
      {
        id: "lordperrout",
        name: "Lord Perrout Advocacia",
        category: "institucional",
        tag: "Sitio Institucional",
        problem: "Transmitir la seriedad, cercanía y autoridad de un despacho de abogados.",
        strategy: "Estética sobria, áreas de actuación claras y una atención explicada por etapas.",
        solution: "Sitio institucional con áreas de actuación (civil, laboral, empresarial y previsional) y contacto directo.",
        delivery: "Presencia profesional, responsive y alineada con el sector jurídico.",
        tech: ["Next.js", "React", "Tailwind CSS"],
        link: "https://lord-perrout-advocacia.vercel.app",
      },
      {
        id: "feline",
        name: "Feline Care",
        category: "institucional",
        tag: "Sitio Institucional",
        problem: "Concienciar sobre el cuidado de gatos, la adopción responsable y la lucha contra el abandono.",
        strategy: "Contenido educativo organizado en bloques: cuidados, abandono, adopción y veterinarias.",
        solution: "Portal informativo con guía de cuidados, pasos de adopción y recomendación de clínicas.",
        delivery: "Sitio responsive, cálido y fácil de navegar en cualquier dispositivo.",
        tech: ["HTML", "CSS", "JavaScript"],
        link: "https://felinecare25.netlify.app/",
      },
      {
        id: "techconsult",
        name: "Tech Consult",
        category: "landing",
        tag: "Landing Page",
        problem: "Pequeñas empresas sin estructura de TI necesitaban un camino claro para contratar soporte.",
        strategy: "Landing page enfocada en beneficios, con planes de precio de referencia y llamada directa al contacto.",
        solution: "Landing page de consultoría de TI con servicios, diferenciales y canales de contacto.",
        delivery: "Página rápida y directa, pensada para captar leads.",
        tech: ["HTML", "CSS", "JavaScript"],
        link: "https://techconsult25.netlify.app/",
      },
    ],
  },
  differentials: {
    kicker: "Diferenciales",
    title: "Por qué elegir Elias Technology",
    subtitle: "Competencia técnica traducida en un beneficio directo para tu negocio.",
    items: [
      { title: "Desarrollo + análisis de sistemas", desc: "Entendemos las reglas de negocio y los objetivos, no solo el diseño." },
      { title: "Enfoque en experiencia de usuario", desc: "Interfaces que reducen la fricción y guían al visitante a la acción." },
      { title: "Rendimiento y responsividad", desc: "Sitios rápidos e impecables del móvil al monitor grande." },
      { title: "Accesibilidad y calidad técnica", desc: "Código limpio, semántico y preparado para crecer." },
      { title: "Atención al detalle", desc: "Acabado cuidadoso en cada sección, animación y microinteracción." },
      { title: "Comunicación profesional", desc: "Un proceso claro, del primer contacto a la publicación." },
    ],
  },
  methodology: {
    kicker: "Metodología",
    title: "Un proceso claro de principio a fin",
    subtitle: "Cada etapa está pensada para que sepas exactamente qué esperar.",
    steps: [
      { n: "01", title: "Descubrimiento", desc: "Comprensión del negocio, del público y de los objetivos del proyecto." },
      { n: "02", title: "Estrategia", desc: "Definición de estructura, contenido y experiencia para convertir." },
      { n: "03", title: "Diseño", desc: "Construcción de la identidad visual y de las interfaces." },
      { n: "04", title: "Desarrollo", desc: "Implementación técnica con código limpio y de alto rendimiento." },
      { n: "05", title: "Validación", desc: "Pruebas en diferentes dispositivos y navegadores." },
      { n: "06", title: "Publicación", desc: "Entrega, publicación y orientación sobre los próximos pasos." },
    ],
  },
  howItWorks: {
    kicker: "Cómo funciona",
    title: "Contratar es simple y seguro",
    subtitle: "Del primer contacto al sitio en línea, sin complicaciones.",
    steps: [
      { title: "Te pones en contacto", desc: "Por el formulario o WhatsApp, nos cuentas tu idea." },
      { title: "Entendemos tu proyecto", desc: "Hablamos de objetivos, plazo y alcance." },
      { title: "Definimos la solución", desc: "Presentamos la propuesta y el camino ideal." },
      { title: "Desarrollamos", desc: "Creamos el sitio con seguimiento en cada etapa." },
      { title: "Tú apruebas", desc: "Ajustamos los detalles hasta que quede a tu gusto." },
      { title: "Publicamos", desc: "Lo ponemos en línea y orientamos los próximos pasos." },
    ],
  },
  faq: {
    kicker: "Preguntas",
    title: "Preguntas frecuentes",
    subtitle: "Las respuestas a lo que suele surgir antes de empezar un proyecto.",
    items: [
      { q: "¿Cuánto cuesta crear un sitio?", a: "El valor depende del alcance, la cantidad de páginas y las funcionalidades. Tras entender tu proyecto, presento un presupuesto personalizado y transparente." },
      { q: "¿Cuánto tiempo lleva?", a: "El plazo varía según la complejidad. Las landing pages suelen ser más rápidas que los sitios completos o las aplicaciones. Definimos un cronograma al inicio." },
      { q: "¿Crean sitios para cualquier sector?", a: "Sí. He desarrollado proyectos para áreas como abogacía, servicios y tecnología, y el enfoque se adapta a tu segmento." },
      { q: "¿El sitio funciona en el móvil?", a: "Siempre. Todo proyecto se desarrolla mobile-first y se prueba en distintos tamaños de pantalla." },
      { q: "¿El sitio queda optimizado para Google?", a: "Sí. Aplico SEO técnico desde el inicio: estructura semántica, metadatos, rendimiento y buenas prácticas." },
      { q: "¿Puedo solicitar cambios?", a: "Por supuesto. Los ajustes son parte del proceso hasta que el resultado quede alineado con lo que esperas." },
      { q: "¿Hacen mantenimiento?", a: "Sí, el mantenimiento puede acordarse según la necesidad del proyecto." },
      { q: "¿Cómo funciona el pago?", a: "Las condiciones se definen en la propuesta, según el alcance del proyecto." },
      { q: "¿Puedo contratar solo una landing page?", a: "Sí. Puedes empezar con una sola landing page y evolucionar después, si tiene sentido." },
      { q: "¿El dominio y el alojamiento están incluidos?", a: "Eso se acuerda en el presupuesto. Puedo orientarte sobre dominio y alojamiento o incluirlos según la propuesta." },
    ],
  },
  founder: {
    kicker: "Acerca",
    name: "Rodrigo Elias",
    role: "Founder · Desarrollador Web & Analista de Sistemas",
    bio: [
      "Elias nace de la unión entre desarrollo web y análisis de sistemas. Detrás de la marca está Rodrigo Elias, que combina la creación de interfaces modernas con la comprensión de las reglas de negocio de cada proyecto.",
      "Graduado en Análisis y Desarrollo de Sistemas, con formación técnica complementaria, Rodrigo desarrolla proyectos con React, Next.js y TypeScript, siempre enfocado en rendimiento, accesibilidad y experiencia de usuario.",
      "Esta combinación garantiza sitios que no solo son bonitos: están construidos con propósito, técnica y atención al objetivo real del cliente.",
    ],
    cta: "Hablar con Rodrigo",
  },
  contact: {
    kicker: "Contacto",
    title: "Hablemos de tu proyecto",
    subtitle: "Completa los campos o escríbeme por WhatsApp. Respondo con una propuesta personalizada.",
    form: {
      name: "Nombre",
      company: "Empresa",
      whatsapp: "WhatsApp",
      email: "Correo",
      projectType: "Tipo de proyecto",
      projectTypes: ["Landing Page", "Sitio Institucional", "Sitio Comercial", "E-commerce", "Automatización de Procesos", "Rediseño", "Solución Web", "Aún no lo sé"],
      budget: "Rango de inversión (opcional)",
      budgets: ["Prefiero conversar", "Hasta $500", "$500 – $1.500", "$1.500 – $3.000", "Más de $3.000"],
      message: "Mensaje",
      messagePlaceholder: "Cuéntame un poco sobre tu proyecto y objetivos...",
      submit: "Enviar mensaje",
      sending: "Enviando...",
      success: "¡Mensaje recibido! Respondo en hasta 1 día hábil.",
      errorInvalid: "Revisa los campos: nombre y mensaje son obligatorios.",
      errorContact: "Indica un WhatsApp o correo para responderte.",
      errorServer: "No fue posible enviar ahora. Intenta por WhatsApp.",
      or: "o",
      whatsappButton: "Enviar por WhatsApp",
    },
    directTitle: "¿Prefieres el contacto directo?",
    directDesc: "Contáctame por los canales de abajo.",
  },
  footer: {
    tagline: "Presencia digital que trabaja para tu negocio.",
    rights: "Todos los derechos reservados.",
    builtWith: "Desarrollado con Next.js, React y TypeScript.",
    nav: "Navegación",
    contact: "Contacto",
  },
    waMessage: "¡Hola, Rodrigo! Vi el sitio de Elias Technology y me gustaría hablar sobre un proyecto.",
  privacy: {
    title: "Política de Privacidad",
    intro:
      "Esta política explica cómo Elias Technology recopila, utiliza y protege sus datos personales, de acuerdo con la Ley General de Protección de Datos de Brasil (LGPD).",
    updated: "Última actualización: octubre de 2026",
    sections: [
      {
        title: "Qué datos recopilamos",
        body: "Al enviar el formulario de contacto, recopilamos nombre, empresa, e-mail, WhatsApp, tipo de proyecto, rango de inversión y su mensaje. También registramos métricas de navegación anónimas (páginas visitadas y clics en botones), sin cookies de seguimiento y sin almacenar su dirección IP.",
      },
      {
        title: "Para qué los usamos",
        body: "Los datos del formulario se utilizan exclusivamente para responder a su contacto y elaborar propuestas. Las métricas anónimas solo sirven para mejorar el sitio.",
      },
      {
        title: "Base legal y uso compartido",
        body: "El tratamiento se basa en su consentimiento y en medidas precontractuales. No vendemos ni compartimos sus datos con terceros con fines de marketing.",
      },
      {
        title: "Conservación y seguridad",
        body: "Los datos se almacenan en una base de datos protegida, con acceso restringido a la administración, durante el tiempo necesario para atenderle o hasta que solicite su eliminación.",
      },
      {
        title: "Sus derechos",
        body: "Puede solicitar el acceso, la corrección, la portabilidad o la eliminación de sus datos en cualquier momento a través del e-mail de contacto indicado en el pie de página.",
      },
    ],
    consentLabel: "Acepto el uso de mis datos para recibir respuesta a este contacto, según la",
    linkLabel: "Política de Privacidad",
    errorConsent: "Para enviar, confirme que acepta la Política de Privacidad.",
    errorRate: "Recibimos varios mensajes en poco tiempo. Espere unos minutos o escríbanos por WhatsApp.",
  },
}

export const dictionaries: Record<Lang, Dict> = { pt, en, es }
