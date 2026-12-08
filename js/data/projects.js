/* ==========================================================================
   Lucas Igreja Portfolio — Structured Content, Copy & 10 Behance Projects
   Browser-safe global object so index.html works via HTTP and file://
   ========================================================================== */

(function attachPortfolioData(global) {
  const PORTFOLIO_DATA = {
    profile: {
      name: 'LUCAS IGREJA',
      email: 'lucas.igreja@gmail.com',
      behanceUrl: 'https://www.behance.net/lucasigreja',
      linkedinUrl: 'https://www.linkedin.com/in/lucasigreja/',
      location: 'BRASÍLIA, BR'
    },

    copy: {
      en: {
        nav: {
          about: 'ABOUT',
          projects: 'PROJECTS',
          career: 'CAREER',
          contact: 'CONTACT'
        },
        aria: {
          primaryNav: 'Primary navigation',
          langSwitcher: 'Language switcher',
          openMenu: 'Open navigation menu',
          closeMenu: 'Close navigation menu',
          mobileNav: 'Mobile Navigation',
          mobileNavLinks: 'Mobile navigation links',
          aboutPortrait: 'Portrait placeholder (4:5)',
          activeProjectCounter: 'Active project counter',
          carouselControls: 'Projects carousel controls',
          projectsCarousel: 'Projects carousel',
          careerSections: 'Career sections',
          disciplines: 'Core design disciplines',
          contactLinks: 'Contact links'
        },
        hero: {
          eyebrowLeft: 'PRODUCT DESIGN & VISUAL SYSTEMS',
          eyebrowStatus: 'OPEN FOR WORK',
          eyebrowExp: '12+ YEARS',
          titleLine1: 'PRODUCT DESIGN',
          titleLine2: '& VISUAL SYSTEMS',
          scrollCue: 'SCROLL TO EXPLORE ↓'
        },
        about: {
          heading: 'ABOUT',
          statement:
            'I design clear, high-craft digital products and scalable visual systems. Backed by 12+ years in brand identity and art direction, I turn complex flows into structured UI, interactive Figma prototypes, and AI-accelerated front-end builds — collaborating with product teams worldwide.',
          ctaEvolution: 'CAREER EVOLUTION',
          ctaBehance: 'BEHANCE ARCHIVE ↗'
        },
        projects: {
          heading: 'PROJECTS',
          filters: {
            all: 'ALL (10)',
            uiux: 'UI/UX (02)',
            branding: 'BRANDING (05)',
            editorial: 'EDITORIAL & OOH (03)'
          },
          viewCase: 'VIEW CASE',
          scrollHint: 'ACTIVE INDEX',
          prevProject: 'Previous project',
          nextProject: 'Next project'
        },
        disciplines: {
          eyebrow: '// DISCIPLINES //'
        },
        career: {
          heading: 'CAREER',
          experienceHeading: 'PROFESSIONAL EXPERIENCE',
          educationHeading: 'SPECIALIZATIONS & DEGREES'
        },
        cta: {
          heading: "LOOKING FOR A PRODUCT DESIGNER WITH BRAND CRAFT? LET'S TALK.",
          primaryBtn: 'GET IN CONTACT',
          copyEmail: 'COPY EMAIL · lucas.igreja@gmail.com'
        },
        footer: {
          bio: 'Product & UI/UX Designer backed by 12+ years in brand systems and art direction. Crafting scalable interfaces, prototypes, and digital products.',
          colMain: 'MAIN',
          colProjects: 'PROJECTS',
          colContact: 'CONTACT ME',
          links: {
            home: 'HOME',
            about: 'ABOUT',
            projects: 'PROJECTS',
            career: 'CAREER',
            contact: 'CONTACT',
            email: 'EMAIL',
            behance: 'BEHANCE',
            linkedin: 'LINKEDIN'
          },
          backToTop: 'BACK TO TOP ↑',
          rights: '© 2026 LUCAS IGREJA. ALL RIGHTS RESERVED.'
        },
        modal: {
          role: 'ROLE',
          year: 'YEAR',
          era: 'ERA',
          tools: 'TOOLS',
          overview: 'OVERVIEW',
          toolsHeading: 'TOOLS',
          context: '01 / CONTEXT',
          approach: '02 / DESIGN APPROACH',
          outcome: '03 / OUTCOME & CRAFT',
          behanceBtn: 'VIEW FULL GALLERY ON BEHANCE ↗',
        liveDemoCta: 'LIVE DEMO',
        galleryHint: 'PROJECT GALLERY',
          prevShort: 'PREV',
          nextShort: 'NEXT',
          prevProjectBtn: 'PREV PROJECT',
          nextProjectBtn: 'NEXT PROJECT',
          prevBtn: '← PREV PROJECT',
          nextBtn: 'NEXT PROJECT →',
          closeBtn: 'CLOSE [ESC]',
          evolutionTitle: 'CAREER EVOLUTION · 2013–2026',
          evolutionSubtitle: '12+ years pairing brand systems and art direction with end-to-end UI/UX and interactive product design.',
          experienceHeading: 'PROFESSIONAL EXPERIENCE',
          educationHeading: 'SPECIALIZATIONS & DEGREES',
          languagesLabel: 'LANGUAGES: PORTUGUESE (NATIVE) · ENGLISH (FLUENT) · SPANISH (CONVERSATIONAL)'
        },
        toasts: {
          copiedEmail: 'Copied lucas.igreja@gmail.com',
          langSwitched: 'Language: English'
        }
      },

      pt: {
        nav: {
          about: 'SOBRE',
          projects: 'PROJETOS',
          career: 'CARREIRA',
          contact: 'CONTATO'
        },
        aria: {
          primaryNav: 'Navegação principal',
          langSwitcher: 'Seletor de idioma',
          openMenu: 'Abrir menu de navegação',
          closeMenu: 'Fechar menu de navegação',
          mobileNav: 'Navegação mobile',
          mobileNavLinks: 'Links de navegação mobile',
          aboutPortrait: 'Espaço reservado para retrato (4:5)',
          activeProjectCounter: 'Contador de projeto ativo',
          carouselControls: 'Controles do carrossel de projetos',
          projectsCarousel: 'Carrossel de projetos',
          careerSections: 'Seções de carreira',
          disciplines: 'Principais disciplinas de design',
          contactLinks: 'Links de contato'
        },
        hero: {
          eyebrowLeft: 'DESIGN DE PRODUTO & SISTEMAS VISUAIS',
          eyebrowStatus: 'DISPONÍVEL',
          eyebrowExp: '12+ ANOS',
          titleLine1: 'DESIGN DE PRODUTO',
          titleLine2: '& SISTEMAS VISUAIS',
          scrollCue: 'ROLE PARA EXPLORAR ↓'
        },
        about: {
          heading: 'SOBRE',
          statement:
            'Projeto produtos digitais claros e sistemas visuais escaláveis. Com mais de 12 anos em identidade visual e direção de arte, transformo fluxos complexos em interfaces estruturadas, protótipos interativos no Figma e builds front-end acelerados por IA — colaborando com times de produto no mundo todo.',
          ctaEvolution: 'EVOLUÇÃO PROFISSIONAL',
          ctaBehance: 'ARQUIVO BEHANCE ↗'
        },
        projects: {
          heading: 'PROJETOS',
          filters: {
            all: 'TODOS (10)',
            uiux: 'UI/UX (02)',
            branding: 'MARCAS (05)',
            editorial: 'EDITORIAL & OOH (03)'
          },
          viewCase: 'VER CASE',
          scrollHint: 'ÍNDICE ATIVO',
          prevProject: 'Projeto anterior',
          nextProject: 'Próximo projeto'
        },
        disciplines: {
          eyebrow: '// DISCIPLINAS //'
        },
        career: {
          heading: 'CARREIRA',
          experienceHeading: 'EXPERIÊNCIA PROFISSIONAL',
          educationHeading: 'ESPECIALIZAÇÕES & FORMAÇÃO'
        },
        cta: {
          heading: 'PROCURANDO UM PRODUCT DESIGNER COM RIGOR VISUAL? VAMOS CONVERSAR.',
          primaryBtn: 'ENTRAR EM CONTATO',
          copyEmail: 'COPIAR E-MAIL · lucas.igreja@gmail.com'
        },
        footer: {
          bio: 'Product & UI/UX Designer com mais de 12 anos em sistemas de marca e direção de arte. Criando interfaces escaláveis, protótipos e produtos digitais.',
          colMain: 'PRINCIPAL',
          colProjects: 'PROJETOS',
          colContact: 'CONTATO',
          links: {
            home: 'INÍCIO',
            about: 'SOBRE',
            projects: 'PROJETOS',
            career: 'CARREIRA',
            contact: 'CONTATO',
            email: 'E-MAIL',
            behance: 'BEHANCE',
            linkedin: 'LINKEDIN'
          },
          backToTop: 'VOLTAR AO TOPO ↑',
          rights: '© 2026 LUCAS IGREJA. TODOS OS DIREITOS RESERVADOS.'
        },
        modal: {
          role: 'ATUAÇÃO',
          year: 'ANO',
          era: 'FASE',
          tools: 'FERRAMENTAS',
          overview: 'VISÃO GERAL',
          toolsHeading: 'FERRAMENTAS',
          context: '01 / CONTEXTO',
          approach: '02 / ABORDAGEM DE DESIGN',
          outcome: '03 / RESULTADO & OFÍCIO',
          behanceBtn: 'VER PROJETO NO BEHANCE ↗',
        liveDemoCta: 'DEMO AO VIVO',
        galleryHint: 'GALERIA DO PROJETO',
          prevShort: 'ANT',
          nextShort: 'PRÓX',
          prevProjectBtn: 'PROJETO ANT.',
          nextProjectBtn: 'PRÓX. PROJETO',
          prevBtn: '← PROJETO ANTERIOR',
          nextBtn: 'PRÓXIMO PROJETO →',
          closeBtn: 'FECHAR [ESC]',
          evolutionTitle: 'EVOLUÇÃO PROFISSIONAL · 2013–2026',
          evolutionSubtitle: 'Mais de 12 anos unindo sistemas de marca e direção de arte ao design de produto e UI/UX ponta a ponta.',
          experienceHeading: 'EXPERIÊNCIA PROFISSIONAL',
          educationHeading: 'ESPECIALIZAÇÕES & FORMAÇÃO',
          languagesLabel: 'IDIOMAS: PORTUGUÊS (NATIVO) · INGLÊS (FLUENTE) · ESPANHOL (CONVERSAÇÃO)'
        },
        toasts: {
          copiedEmail: 'E-mail lucas.igreja@gmail.com copiado',
          langSwitched: 'Idioma: Português (PT-BR)'
        }
      }
    },

    /* All 10 Real Behance Projects (Newest -> Oldest; set visible: false to hide without deleting assets) */
    projects: [
      {
        id: 'sonar-bsb',
        visible: true,
        index: '01',
        category: 'uiux',
        year: '2026',
        behanceUrl: 'https://www.behance.net/gallery/253500979/UIUX-Design-Sonar-BSB',
        liveDemoUrl: 'https://lucasigreja5.github.io/Sonar-BSB/',
        liveDemoLabelEn: 'OPEN LIVE DEMO',
        liveDemoLabelPt: 'ABRIR DEMO AO VIVO',
        image: 'assets/projects/sonar-bsb-mockup.png',
        video: 'assets/projects/videos/sonar-bsb-reel.mp4',
        videoMobile: 'assets/projects/videos/sonar-bsb-reel-mobile.mp4',
        gallery: [
          {
            src: 'assets/projects/sonar-bsb-mockup.png',
            labelEn: '01 · 3D Product Mockup',
            labelPt: '01 · Mockup 3D do Produto'
          },
          {
            type: 'video',
            src: 'assets/projects/videos/sonar-bsb-reel.mp4',
            mobileSrc: 'assets/projects/videos/sonar-bsb-reel-mobile.mp4',
            poster: 'assets/projects/sonar-bsb-mockup.png',
            labelEn: '02 · Editorial Showcase Reel',
            labelPt: '02 · Reel Editorial do Projeto'
          },
          {
            src: 'assets/projects/behance/sonar-bsb/01-cover.png',
            labelEn: '03 · Overview Cover',
            labelPt: '03 · Capa Geral'
          },
          {
            src: 'assets/projects/behance/sonar-bsb/02-login.png',
            labelEn: '04 · Login & Frequency Splash',
            labelPt: '04 · Login & Splash Frequency'
          },
          {
            src: 'assets/projects/behance/sonar-bsb/03-home.png',
            labelEn: '05 · Discovery Feed (Behance)',
            labelPt: '05 · Feed de Eventos (Behance)'
          },
          {
            src: 'assets/projects/behance/sonar-bsb/04-search.png',
            labelEn: '06 · Event Search & Filters',
            labelPt: '06 · Busca & Filtros'
          },
          {
            src: 'assets/projects/behance/sonar-bsb/05-event-details.png',
            labelEn: '07 · Event Details Screen',
            labelPt: '07 · Detalhes do Evento'
          },
          {
            src: 'assets/projects/behance/sonar-bsb/06-live-demo-modal.png',
            labelEn: '08 · Live Interactive Build',
            labelPt: '08 · Build Interativa ao Vivo'
          },
          {
            src: 'assets/projects/behance/sonar-bsb/07-tickets.png',
            labelEn: '09 · My Tickets & E-Tickets',
            labelPt: '09 · Meus Ingressos & E-Tickets'
          }
        ],
        coverStyle: 'sonar-bsb',
        tools: ['Figma', 'Design Systems', 'Motion Prototyping', 'AI-Assisted Build'],
        en: {
          title: 'SONAR BSB',
          subtitle: 'Underground Music Discovery & E-Ticketing App',
          categoryLabel: 'PRODUCT & UI/UX',
          era: '2026 · DIGITAL PRODUCT',
          role: 'Product & UI/UX Designer',
          context:
            'Underground electronic events are often scattered across messaging groups and fragmented links, making discovery and ticket access slow on mobile. Sonar BSB consolidates browsing, filtering, checkout, and digital pass retrieval into one focused nightlife product.',
          approach:
            'Architected a high-contrast indigo and electric-lime identity anchored by a scannable light-mode event feed, modular filter chips, clear typographic hierarchy, and custom soundwave iconography. Every state — from onboarding and search to ticket confirmation — was built as a reusable Figma component system with fluid micro-interactions.',
          outcome:
            'Shipped from end-to-end Figma prototype into a live, AI-assisted interactive web build featuring working event discovery, checkout flow, and QR e-ticket passes ready to test in the browser.'
        },
        pt: {
          title: 'SONAR BSB',
          subtitle: 'App Mobile de Eventos & E-Ticketing',
          categoryLabel: 'PRODUTO & UI/UX',
          era: '2026 · PRODUTO DIGITAL',
          role: 'Product & UI/UX Designer',
          context:
            'Eventos de música eletrônica costumam ficar espalhados em grupos e links fragmentados, tornando a descoberta e a compra lentas no celular. O Sonar BSB reúne curadoria, filtros, pagamento e acesso ao ingresso digital em um único produto mobile.',
          approach:
            'Estruturado com identidade de alto contraste em índigo e verde-lima combinada a um feed claro e escaneável, filtros modulares, hierarquia tipográfica precisa e iconografia autoral de onda sonora. Cada tela — do onboarding à confirmação de compra — foi organizada em componentes reutilizáveis no Figma com micro-interações fluidas.',
          outcome:
            'Levado do protótipo completo no Figma a uma build web interativa ao vivo, acelerada por IA, com navegação funcional, fluxo de pagamento e visualização de e-ticket em QR Code testáveis direto no navegador.'
        }
      },
      {
        id: 'olivias-coffee',
        visible: true,
        index: '02',
        category: 'uiux',
        year: '2026',
        behanceUrl: 'https://www.behance.net/gallery/249639151/UIUX-Design-Olivias-Coffee-Beans',
        liveDemoUrl: 'https://lucasigreja5.github.io/Olivia-Coffee-Beans/',
        liveDemoLabelEn: 'OPEN LIVE DEMO',
        liveDemoLabelPt: 'ABRIR DEMO AO VIVO',
        image: 'assets/projects/olivias-coffee-mockup.png',
        video: 'assets/projects/videos/olivias-coffee-reel.mp4',
        videoMobile: 'assets/projects/videos/olivias-coffee-reel-mobile.mp4',
        gallery: [
          {
            src: 'assets/projects/olivias-coffee-mockup.png',
            labelEn: '01 · 3D Product Mockup',
            labelPt: '01 · Mockup 3D do Produto'
          },
          {
            type: 'video',
            src: 'assets/projects/videos/olivias-coffee-reel.mp4',
            mobileSrc: 'assets/projects/videos/olivias-coffee-reel-mobile.mp4',
            poster: 'assets/projects/olivias-coffee-mockup.png',
            labelEn: '02 · Editorial Showcase Reel',
            labelPt: '02 · Reel Editorial do Projeto'
          },
          {
            src: 'assets/projects/behance/olivias-coffee/01-desktop-hero.png',
            labelEn: '03 · Live Hero & Navigation',
            labelPt: '03 · Hero & Navegação ao Vivo'
          },
          {
            src: 'assets/projects/behance/olivias-coffee/02-desktop-roasts.png',
            labelEn: '04 · Roasts & Flights Catalog',
            labelPt: '04 · Catálogo de Torras & Kits'
          },
          {
            src: 'assets/projects/behance/olivias-coffee/03-desktop-configurator.png',
            labelEn: '05 · Bag & Subscription Configurator',
            labelPt: '05 · Configurador de Pacote & Assinatura'
          },
          {
            src: 'assets/projects/behance/olivias-coffee/04-desktop-quiz.png',
            labelEn: '06 · 30-Sec Coffee Match Quiz',
            labelPt: '06 · Quiz de Café em 30s'
          },
          {
            src: 'assets/projects/behance/olivias-coffee/05-desktop-impact.png',
            labelEn: '07 · Seed-to-Cup Impact Tracker',
            labelPt: '07 · Rastreador de Impacto Semente-à-Xícara'
          },
          {
            src: 'assets/projects/behance/olivias-coffee/06-desktop-story.png',
            labelEn: '08 · Brewing Social Equity Story',
            labelPt: '08 · História & Equidade Social'
          },
          {
            src: 'assets/projects/behance/olivias-coffee/07-desktop-checkout.png',
            labelEn: '09 · Desktop Checkout & Cart Flow',
            labelPt: '09 · Fluxo de Checkout Desktop'
          },
          {
            src: 'assets/projects/behance/olivias-coffee/08-mobile-home.png',
            labelEn: '10 · Mobile Storefront Hero',
            labelPt: '10 · Hero da Loja Mobile'
          },
          {
            src: 'assets/projects/behance/olivias-coffee/09-mobile-shop.png',
            labelEn: '11 · Mobile Roast Catalog',
            labelPt: '11 · Catálogo Mobile de Torras'
          },
          {
            src: 'assets/projects/behance/olivias-coffee/10-mobile-checkout.png',
            labelEn: '12 · Mobile Checkout UI',
            labelPt: '12 · Checkout Mobile'
          }
        ],
        coverStyle: 'olivias-coffee',
        tools: ['Figma', 'Responsive UI', 'E-Commerce UX', 'AI-Assisted Build'],
        en: {
          title: "OLIVIA'S COFFEE BEANS",
          subtitle: 'Specialty Coffee E-Commerce & Subscription Storefront',
          categoryLabel: 'PRODUCT & E-COMMERCE',
          era: '2026 · DIGITAL PRODUCT',
          role: 'Product & UI/UX Designer',
          context:
            'Direct-to-consumer specialty coffee stores frequently overwhelm first-time buyers with origin jargon, grind options, and subscription cadence. Olivia’s Coffee Beans was designed end-to-end to turn flavor discovery and custom bag configuration into a frictionless cross-device shopping flow.',
          approach:
            'Designed synchronized mobile and desktop layouts in Figma around a warm forest-green glassmorphic system, pairing editorial product photography with a guided 3-step roast match quiz, instant EN/PT and USD/BRL switching, and real-time bag weight, grind, and recurring discount pricing.',
          outcome:
            'Translated directly into a live, AI-assisted interactive storefront covering 7 SKUs, animated price totals, a Seed-to-Cup sustainability impact tracker, slide-over promo cart drawer, and complete simulated checkout.'
        },
        pt: {
          title: "OLIVIA'S COFFEE BEANS",
          subtitle: 'E-Commerce & Assinatura de Café Especial',
          categoryLabel: 'PRODUTO & E-COMMERCE',
          era: '2026 · PRODUTO DIGITAL',
          role: 'Product & UI/UX Designer',
          context:
            'Lojas digitais de café especial costumam gerar atrito com termos técnicos, tipos de moagem e planos de assinatura confusos. O Olivia’s Coffee Beans foi projetado ponta a ponta para transformar a descoberta de sabores e a configuração de pacotes em uma jornada fluida no mobile e no desktop.',
          approach:
            'Desenvolvido a partir de layouts responsivos sincronizados no Figma com estética glassmórfica em verde-floresta, combinando fotografia autoral, quiz guiado de recomendação em 3 passos, alternância instantânea EN/PT e USD/BRL e precificação dinâmica por peso, moagem e recorrência.',
          outcome:
            'Convertido diretamente em uma loja web interativa ao vivo com apoio de IA, integrando catálogo de 7 produtos, totais animados, rastreador de impacto Semente-à-Xícara, gaveta de carrinho com cupons e checkout simulado completo.'
        }
      },
      {
        id: 'gdf-cic',
        visible: true,
        index: '03',
        category: 'branding',
        year: '2022',
        behanceUrl: 'https://www.behance.net/gallery/258989415/GDF-Logomarca-Capital-Ibero-Americana-das-Culturas',
        image: 'assets/projects/gdf-cic-mockup.png',
        video: 'assets/projects/videos/gdf-cic-reel.mp4',
        videoMobile: 'assets/projects/videos/gdf-cic-reel-mobile.mp4',
        gallery: [
          {
            src: 'assets/projects/gdf-cic-mockup.png',
            labelEn: '01 · Brand Identity Showcase',
            labelPt: '01 · Apresentação da Identidade'
          },
          {
            type: 'video',
            src: 'assets/projects/videos/gdf-cic-reel.mp4',
            mobileSrc: 'assets/projects/videos/gdf-cic-reel-mobile.mp4',
            poster: 'assets/projects/gdf-cic-mockup.png',
            labelEn: '02 · Editorial Showcase Reel',
            labelPt: '02 · Reel Editorial do Projeto'
          },
          {
            src: 'assets/projects/behance/gdf-cic/02-concept-exploration.png',
            labelEn: '03 · Concept Exploration — Cobogó vs. Athos Bulcão',
            labelPt: '03 · Exploração Conceitual — Cobogó vs. Athos Bulcão'
          },
          {
            src: 'assets/projects/behance/gdf-cic/03-brand-system-lockups.png',
            labelEn: '04 · Official Brand System & Lockups',
            labelPt: '04 · Sistema Oficial e Assinaturas'
          },
          {
            src: 'assets/projects/behance/gdf-cic/04-cultural-applications.png',
            labelEn: '05 · Pattern System & Cultural Rollout',
            labelPt: '05 · Padrão Gráfico e Aplicações Culturais'
          }
        ],
        coverStyle: 'gdf-cic',
        tools: ['Adobe Illustrator', 'Brand Systems', 'Typography'],
        en: {
          title: 'GDF — CAPITAL IBERO-AMERICANA DAS CULTURAS',
          subtitle: 'Official Visual Identity System (CIC 2022)',
          categoryLabel: 'BRAND SYSTEM',
          era: '2019–2022 · BRAND SYSTEMS',
          role: 'Art Director (GDF / SECOM)',
          context:
            'Brasília’s 2022 UCCI designation as Ibero-American Capital of Cultures required an official emblem capable of uniting film showcases, book fairs, museum exhibitions, performing arts, and international diplomatic institutions under one cohesive civic signature.',
          approach:
            'Pitched two modernist visual directions rooted in Brasília’s architectural heritage — a fine concrete cobogó geometric study and the winning system pairing a bold BSB 2022 block with Athos Bulcão’s modular azulejo pattern band across four positive and civic-cobalt reversed lockups.',
          outcome:
            'Selected unanimously as the official mark by the curatorial committee and extended into continuous exhibition friezes, cultural merchandise, press and curatorial credentials, civic venue wayfinding, and international institutional communications.'
        },
        pt: {
          title: 'GDF — CAPITAL IBERO-AMERICANA DAS CULTURAS',
          subtitle: 'Sistema de Identidade Visual Oficial (CIC 2022)',
          categoryLabel: 'SISTEMA DE MARCA',
          era: '2019–2022 · SISTEMAS DE MARCA',
          role: 'Diretor de Arte (GDF / SECOM)',
          context:
            'A designação oficial de Brasília pela UCCI como Capital Ibero-Americana das Culturas 2022 exigia uma identidade visual capaz de unificar mostras de cinema, feiras do livro, exposições, espetáculos culturais e parceiros diplomáticos internacionais sob uma mesma assinatura cívica.',
          approach:
            'Foram desenvolvidas duas rotas modernistas inspiradas na arquitetura de Brasília — um estudo linear baseado nos cobogós de concreto e a proposta vencedora, que combina o bloco BSB 2022 a uma faixa modular inspirada nos azulejos de Athos Bulcão em quatro assinaturas positivas e negativas em azul cívico.',
          outcome:
            'Escolhida como marca oficial pelo comitê curatorial e desdobrada em faixas modulares para eventos, ecobags e catálogos expositivos, credenciais curatoriais, sinalização de equipamentos culturais e comunicação institucional internacional.'
        }
      },
      {
        id: 'gdf-undf',
        visible: true,
        index: '04',
        category: 'branding',
        year: '2021',
        behanceUrl: 'https://www.behance.net/gallery/126763223/GDF-Logomarca-Universidade-do-Distrito-Federal-UnDF',
        image: 'assets/projects/gdf-undf-mockup.png',
        video: 'assets/projects/videos/gdf-undf-reel.mp4',
        videoMobile: 'assets/projects/videos/gdf-undf-reel-mobile.mp4',
        gallery: [
          {
            src: 'assets/projects/gdf-undf-mockup.png',
            labelEn: '01 · Brand Identity Showcase',
            labelPt: '01 · Apresentação da Identidade'
          },
          {
            type: 'video',
            src: 'assets/projects/videos/gdf-undf-reel.mp4',
            mobileSrc: 'assets/projects/videos/gdf-undf-reel-mobile.mp4',
            poster: 'assets/projects/gdf-undf-mockup.png',
            labelEn: '02 · Editorial Showcase Reel',
            labelPt: '02 · Reel Editorial do Projeto'
          },
          {
            src: 'assets/projects/behance/gdf-undf/02-evolution-board.png',
            labelEn: '03 · Brand Evolution (FUNAB → UnAD → UnDF)',
            labelPt: '03 · Evolução da Marca (FUNAB → UnAD → UnDF)'
          },
          {
            src: 'assets/projects/behance/gdf-undf/03-manual-guidelines.png',
            labelEn: '04 · Brand Manual — Grid, Palette & Typography',
            labelPt: '04 · Manual da Marca — Grid, Cores & Tipografia'
          },
          {
            src: 'assets/projects/behance/gdf-undf/04-merch-showcase.jpg',
            labelEn: '05 · Institutional Apparel & Merchandise',
            labelPt: '05 · Vestuário & Produtos Institucionais'
          }
        ],
        coverStyle: 'gdf-undf',
        tools: ['Adobe Illustrator', 'Adobe InDesign', 'Adobe Photoshop', 'Brand Guidelines'],
        en: {
          title: 'GDF — UNDF',
          subtitle: 'Brand Evolution, Guidelines & Rollout (FUNAB → UnAD → UnDF)',
          categoryLabel: 'BRAND SYSTEM',
          era: '2019–2022 · BRAND SYSTEMS',
          role: 'Art Director (GDF / SECOM)',
          context:
            'Originally initiated as a rebrand for FUNAB (Open University Foundation) and evolving through multiple visual studies into the interim UnAD name before solidifying as the permanent public university of the Federal District (UnDF), the project demanded an enduring visual system spanning governance and physical campus rollout.',
          approach:
            'Iterated from isometric book concepts and geometric mosaic tests before locking a scalable mark of three forward-pointing chevron modules in a graduated navy-to-sky civic palette.',
          outcome:
            'Delivered the full end-to-end institutional implementation: production-ready stationery collateral (folder, A4 letterhead, envelopes, ID badge, business cards) alongside custom-embroidered campus apparel.'
        },
        pt: {
          title: 'GDF — UNDF',
          subtitle: 'Evolução de Marca, Manual & Papelaria (FUNAB → UnAD → UnDF)',
          categoryLabel: 'SISTEMA DE MARCA',
          era: '2019–2022 · SISTEMAS DE MARCA',
          role: 'Diretor de Arte (GDF / SECOM)',
          context:
            'Iniciado originalmente como o redesign da FUNAB e passando por sucessivos estudos visuais até a nomenclatura intermediária UnAD antes de se consolidar como a Universidade do Distrito Federal (UnDF), o projeto exigia um sistema visual completo capaz de unir governança institucional e presença física de campus.',
          approach:
            'Evoluiu de conceitos com livros isométricos e mosaicos geométricos até consolidar o símbolo de três módulos em chevron em azul institucional degradê.',
          outcome:
            'Entregou todo o desdobramento institucional pronto para produção: enxoval completo de papelaria (pasta, timbrado A4, envelopes, crachá e cartão de visitas) e linha de vestuário acadêmico com aplicação bordada e estampada.'
        }
      },
      {
        id: 'gdf-economia',
        visible: false,
        index: '05',
        category: 'branding',
        year: '2021',
        behanceUrl: 'https://www.behance.net/gallery/116386429/GDF-Marca-Secretaria-de-Economia',
        image: 'assets/projects/gdf-economia-mockup.png',
        gallery: [
          {
            src: 'assets/projects/gdf-economia-mockup.png',
            labelEn: '01 · Stationery Suite Mockup',
            labelPt: '01 · Mockup de Papelaria'
          },
          {
            src: 'assets/projects/behance/gdf-economia/01-brand-board.png',
            labelEn: '02 · Identity Presentation Board',
            labelPt: '02 · Prancha de Identidade'
          }
        ],
        coverStyle: 'gdf-economia',
        tools: ['Adobe Illustrator', 'Institutional Branding'],
        en: {
          title: 'GDF — SECRETARIA DE ECONOMIA',
          subtitle: 'Secretariat of Economy Brand Emblem',
          categoryLabel: 'BRAND SYSTEM',
          era: '2019–2022 · BRAND SYSTEMS',
          role: 'Art Director (GDF / SECOM)',
          context:
            'Merging multiple public finance and administrative bodies under the Secretariat of Economy required a single institutional mark clear enough for citizen-facing digital portals and formal government governance.',
          approach:
            'Reinterpreted the regional crossed arrows inside a disciplined cobalt-blue spherical emblem, simplifying complex civic symbolism into clean geometry with reliable contrast at every scale.',
          outcome:
            'Delivered a durable institutional mark engineered for sharp legibility from 16px browser favicons and web headers to large-format press backdrops.'
        },
        pt: {
          title: 'GDF — SECRETARIA DE ECONOMIA',
          subtitle: 'Marca Institucional da Secretaria de Economia',
          categoryLabel: 'SISTEMA DE MARCA',
          era: '2019–2022 · SISTEMAS DE MARCA',
          role: 'Diretor de Arte (GDF / SECOM)',
          context:
            'A unificação de órgãos fiscais e administrativos na Secretaria de Economia exigia um símbolo institucional direto para portais digitais de atendimento ao cidadão e comunicação governamental.',
          approach:
            'Reinterpretou a cruz de Brasília dentro de um emblema esférico azul-cobalto de geometria rigorosa, simplificando o simbolismo cívico com contraste consistente em qualquer escala.',
          outcome:
            'Entregou um sistema visual durável, projetado para máxima legibilidade de favicons digitais a painéis institucionais de grande porte.'
        }
      },
      {
        id: 'gdf-clube',
        visible: false,
        index: '06',
        category: 'branding',
        year: '2020',
        behanceUrl: 'https://www.behance.net/gallery/116385123/GDF-Clube-de-Desconto-do-Servidor',
        image: 'assets/projects/gdf-clube-mockup.png',
        gallery: [
          {
            src: 'assets/projects/gdf-clube-mockup.png',
            labelEn: '01 · Stationery & Kit Mockup',
            labelPt: '01 · Mockup de Papelaria & Kit'
          },
          {
            src: 'assets/projects/behance/gdf-clube/01-brand-board.png',
            labelEn: '02 · Identity Presentation Board',
            labelPt: '02 · Prancha de Identidade'
          },
          {
            src: 'assets/projects/behance/gdf-clube/02-social-campaign.webp',
            labelEn: '03 · Social Media Campaign',
            labelPt: '03 · Campanha Redes Sociais'
          }
        ],
        coverStyle: 'gdf-clube',
        tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Social Media'],
        en: {
          title: 'GDF — CLUBE DE DESCONTO',
          subtitle: 'Civil Servant Discount Program Identity & Campaign',
          categoryLabel: 'BRAND & CAMPAIGN',
          era: '2019–2022 · BRAND SYSTEMS',
          role: 'Art Director (GDF / SECOM)',
          context:
            'To drive adoption of a civil-servant benefits program among both citizens and retail partners, the Secretariat of Economy needed an approachable identity system and modular campaign kit.',
          approach:
            'Combined overlapping shopping-bag shapes in warm orange and dual blues to form a subtle smile, supported by friendly geometric type and reusable social media templates.',
          outcome:
            'Rolled out across partner storefront badges and digital awareness campaigns with instant visual clarity and consistent cross-channel recall.'
        },
        pt: {
          title: 'GDF — CLUBE DE DESCONTO',
          subtitle: 'Identidade e Comunicação do Clube do Servidor',
          categoryLabel: 'MARCA & CAMPANHA',
          era: '2019–2022 · SISTEMAS DE MARCA',
          role: 'Diretor de Arte (GDF / SECOM)',
          context:
            'Para impulsionar a adesão de servidores e estabelecimentos parceiros ao programa de benefícios, a Secretaria de Economia precisava de uma marca acessível e um kit modular de comunicação.',
          approach:
            'Combinou silhuetas sobrepostas de sacolas em laranja e dois tons de azul que formam um sorriso sutil, acompanhadas de tipografia geométrica amigável e templates reutilizáveis para redes sociais.',
          outcome:
            'Implementado em selos de estabelecimentos parceiros e campanhas digitais com reconhecimento imediato e consistência visual.'
        }
      },
      {
        id: 'gdf-fabrica',
        visible: false,
        index: '07',
        category: 'branding',
        year: '2020',
        behanceUrl: 'https://www.behance.net/gallery/116382357/GDF-Nova-Marca-para-a-Fabrica-Social',
        image: 'assets/projects/gdf-fabrica-mockup.png',
        gallery: [
          {
            src: 'assets/projects/gdf-fabrica-mockup.png',
            labelEn: '01 · Stationery & Certificate Mockup',
            labelPt: '01 · Mockup de Papelaria & Certificado'
          },
          {
            src: 'assets/projects/behance/gdf-fabrica/01-brand-board.png',
            labelEn: '02 · Identity Presentation Board',
            labelPt: '02 · Prancha de Identidade'
          }
        ],
        coverStyle: 'gdf-fabrica',
        tools: ['Adobe Illustrator', 'Rebranding'],
        en: {
          title: 'GDF — FÁBRICA SOCIAL',
          subtitle: 'Vocational Training Center Rebranding',
          categoryLabel: 'REBRANDING',
          era: '2019–2022 · BRAND SYSTEMS',
          role: 'Art Director (GDF / SECOM)',
          context:
            'Fábrica Social—a public vocational training initiative—needed a modern rebrand that replaced dated institutional graphics with an optimistic, scalable mark celebrating skilled craftsmanship.',
          approach:
            'Rebuilt industrial gear geometry into a clean factory silhouette pairing interlocking cobalt gears with a warm amber gradient smokestack to signal collective effort and upward mobility.',
          outcome:
            'Unified certificates, facility signage, and institutional communications under a cohesive, human-centered visual system.'
        },
        pt: {
          title: 'GDF — FÁBRICA SOCIAL',
          subtitle: 'Redesign da Marca do Centro de Capacitação',
          categoryLabel: 'REBRANDING',
          era: '2019–2022 · SISTEMAS DE MARCA',
          role: 'Diretor de Arte (GDF / SECOM)',
          context:
            'A Fábrica Social — programa público de qualificação profissional — precisava de um rebranding contemporâneo para substituir peças defasadas por uma marca otimista e escalável.',
          approach:
            'Transformou a geometria de engrenagens industriais em uma silhueta limpa de fábrica, unindo engrenagens azuis a uma chaminé em degradê âmbar que simboliza trabalho coletivo e evolução.',
          outcome:
            'Unificou certificados, sinalização de unidades e comunicação institucional sob um sistema visual humano e consistente.'
        }
      },
      {
        id: 'volvo-xc60',
        visible: true,
        index: '08',
        category: 'editorial',
        year: '2018',
        behanceUrl: 'https://www.behance.net/gallery/116386015/Champion-Volvo-Novo-XC60',
        image: 'assets/projects/champion-volvo-mockup.png',
        video: 'assets/projects/videos/champion-volvo-reel.mp4',
        videoMobile: 'assets/projects/videos/champion-volvo-reel-mobile.mp4',
        gallery: [
          {
            src: 'assets/projects/champion-volvo-mockup.png',
            labelEn: '01 · Campaign & Print Mockup',
            labelPt: '01 · Mockup de Campanha & Impresso'
          },
          {
            type: 'video',
            src: 'assets/projects/videos/champion-volvo-reel.mp4',
            mobileSrc: 'assets/projects/videos/champion-volvo-reel-mobile.mp4',
            poster: 'assets/projects/champion-volvo-mockup.png',
            labelEn: '02 · Editorial Showcase Reel',
            labelPt: '02 · Reel Editorial do Projeto'
          },
          {
            src: 'assets/projects/behance/champion-volvo/01-xc60-ooh-board.png',
            labelEn: '03 · Novo XC60 — Launch Campaign & Monumental OOH',
            labelPt: '03 · Novo XC60 — Campanha de Lançamento & OOH'
          },
          {
            src: 'assets/projects/behance/volvo-xc60/01-ooh-campaign.png',
            labelEn: '04 · Novo XC60 — Full OOH Empena Artwork',
            labelPt: '04 · Novo XC60 — Peça OOH Monumental'
          },
          {
            src: 'assets/projects/behance/champion-volvo/02-selekt-front-spread.png',
            labelEn: '05 · Volvo Selekt — Brasília Architectural Flyers',
            labelPt: '05 · Volvo Selekt — Panfletos Brasília Design'
          },
          {
            src: 'assets/projects/behance/champion-volvo/03-selekt-detail-verso.png',
            labelEn: '06 · Volvo Selekt — Print System & Certified Reverse',
            labelPt: '06 · Volvo Selekt — Sistema Impresso & Verso'
          }
        ],
        coverStyle: 'volvo-xc60',
        tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe InDesign', 'OOH & Print'],
        en: {
          title: 'CHAMPION VOLVO',
          subtitle: 'Novo XC60 Launch OOH & Volvo Selekt Print System',
          categoryLabel: 'ART DIRECTION & PRINT',
          era: '2015–2018 · CAMPAIGNS & PRINT',
          role: 'Art Director (G3 Comunicação)',
          context:
            'Regional dealership and launch campaigns for Champion Volvo in Brasília spanning both the next-generation Novo XC60 outdoor rollout (Park Shopping building wrap) and the Volvo Selekt certified pre-owned program—each demanding strict fidelity to Volvo’s global Scandinavian equity.',
          approach:
            'Built oversized OOH visual hierarchy balancing moody night automotive photography with condensed highway-legible display typography ("O carro que dirige com você"), paired with a two-variant Selekt editorial flyer system framing the V40 and XC40 against Brasília modernist landmarks (National Congress and National Museum) and a structured Approved Used Cars reverse.',
          outcome:
            'Unified flagship launch presence and dealership print collateral under one disciplined brand system—delivering high-impact urban visibility while elevating certified pre-owned communication to luxury editorial standards.'
        },
        pt: {
          title: 'CHAMPION VOLVO',
          subtitle: 'Lançamento Novo XC60 (OOH) & Sistema Impresso Volvo Selekt',
          categoryLabel: 'DIREÇÃO DE ARTE & IMPRESSO',
          era: '2015–2018 · CAMPANHAS & IMPRESSO',
          role: 'Diretor de Arte (G3 Comunicação)',
          context:
            'Campanhas regionais da concessionária Champion Volvo em Brasília reunindo o lançamento do Novo XC60 (com grande empena externa no Park Shopping) e o programa de seminovos certificados Volvo Selekt — exigindo rigor total às diretrizes globais da marca escandinava.',
          approach:
            'Equilibrou fotografia automotiva noturna em tons de ardósia com títulos condensados calibrados para leitura em grande formato ("O carro que dirige com você"), além de um sistema editorial em duas variações de frente posicionando o V40 e o XC40 diante de marcos modernistas de Brasília (Congresso Nacional e Museu Nacional) e verso estruturado de especificações.',
          outcome:
            'Consolidou presença urbana de alto impacto e material impresso de concessionária sob um sistema visual coeso, preservando o posicionamento premium escandinavo tanto no lançamento quanto no programa de seminovos certificados.'
        }
      },
      {
        id: 'volvo-selekt',
        visible: false,
        index: '09',
        category: 'editorial',
        year: '2018',
        behanceUrl: 'https://www.behance.net/gallery/116384255/Champion-Volvo-Brasilia-Design',
        image: 'assets/projects/volvo-selekt-mockup.png',
        gallery: [
          {
            src: 'assets/projects/volvo-selekt-mockup.png',
            labelEn: '01 · Dealership Flyers Mockup',
            labelPt: '01 · Mockup de Panfletos Impressos'
          },
          {
            src: 'assets/projects/behance/volvo-selekt/01-flyer-v40-congresso.png',
            labelEn: '02 · Front Option 1 (V40 · National Congress)',
            labelPt: '02 · Frente Opção 1 (V40 · Congresso)'
          },
          {
            src: 'assets/projects/behance/volvo-selekt/02-flyer-xc40-museu.webp',
            labelEn: '03 · Front Option 2 (XC40 · National Museum)',
            labelPt: '03 · Frente Opção 2 (XC40 · Museu Nacional)'
          },
          {
            src: 'assets/projects/behance/volvo-selekt/03-flyer-verso.webp',
            labelEn: '04 · Flyer Back (Approved Used Cars)',
            labelPt: '04 · Verso (Approved Used Cars)'
          }
        ],
        coverStyle: 'volvo-selekt',
        tools: ['Adobe Photoshop', 'Adobe InDesign', 'Print Systems'],
        en: {
          title: 'CHAMPION VOLVO — BRASÍLIA DESIGN',
          subtitle: 'Volvo Selekt Editorial Print & Campaign System',
          categoryLabel: 'ART DIRECTION & PRINT',
          era: '2015–2018 · CAMPAIGNS & PRINT',
          role: 'Art Director (G3 Comunicação)',
          context:
            'Certified pre-owned automotive promotions often default to cluttered retail flyers. For Champion Volvo Selekt, the brief was to keep pre-owned inventory aligned with Volvo’s luxury Scandinavian positioning and UNESCO Creative City of Design heritage.',
          approach:
            'Built a disciplined two-variant editorial flyer system pairing the V40 and XC40 against iconic modernist landmarks—the National Congress and the National Museum dome—framed with generous negative space, crisp typographic grids, and a structured specification back.',
          outcome:
            'Elevated dealership print collateral into a refined brand-first campaign system that preserved luxury equity while clearly communicating certified program benefits.'
        },
        pt: {
          title: 'CHAMPION VOLVO — BRASÍLIA DESIGN',
          subtitle: 'Sistema Editorial Impresso — Volvo Selekt',
          categoryLabel: 'DIREÇÃO DE ARTE & IMPRESSO',
          era: '2015–2018 · CAMPANHAS & IMPRESSO',
          role: 'Diretor de Arte (G3 Comunicação)',
          context:
            'Campanhas de seminovos costumam cair em panfletos promocionais poluídos. Para o Champion Volvo Selekt, o desafio foi alinhar os veículos certificados ao posicionamento premium escandinavo e ao título de Cidade Criativa do Design da UNESCO.',
          approach:
            'Desenvolveu um sistema editorial com duas variações de frente — posicionando o V40 diante do Congresso Nacional e o XC40 frente à cúpula do Museu Nacional — apoiado por respiro visual, grid tipográfico rigoroso e verso estruturado de especificações.',
          outcome:
            'Elevou o material impresso de concessionária ao padrão editorial de marca premium, comunicando os diferenciais do programa certificado com clareza.'
        }
      },
      {
        id: 'caubr-editorial',
        visible: false,
        index: '10',
        category: 'editorial',
        year: '2015',
        behanceUrl: 'https://www.behance.net/gallery/28966701/Informes-Publicitarios-CAUBR',
        image: 'assets/projects/behance/caubr-editorial/01-eleicoes-caubr.jpg',
        gallery: [
          {
            src: 'assets/projects/behance/caubr-editorial/01-eleicoes-caubr.jpg',
            labelEn: '01 · CAU Elections Print Ad',
            labelPt: '01 · Informe Eleições CAU'
          },
          {
            src: 'assets/projects/behance/caubr-editorial/02-dia-arquiteto.webp',
            labelEn: '02 · Architect & Urbanist Day',
            labelPt: '02 · Dia do Arquiteto e Urbanista'
          },
          {
            src: 'assets/projects/behance/caubr-editorial/03-seminario-legislativo.webp',
            labelEn: '03 · III Legislative Seminar',
            labelPt: '03 · III Seminário Legislativo'
          },
          {
            src: 'assets/projects/behance/caubr-editorial/04-projeto-arquitetonico.webp',
            labelEn: '04 · Architectural Project Resolution',
            labelPt: '04 · Projeto Arquitetônico (Res. 51)'
          },
          {
            src: 'assets/projects/behance/caubr-editorial/05-rrt-museu-rodin.webp',
            labelEn: '05 · RRT Institutional Report',
            labelPt: '05 · Informe Institucional RRT'
          },
          {
            src: 'assets/projects/behance/caubr-editorial/06-rrt-paraty.webp',
            labelEn: '06 · Updated RRT Guidelines (FLIP)',
            labelPt: '06 · Novas Regras de RRT (FLIP)'
          }
        ],
        coverStyle: 'caubr-editorial',
        tools: ['Adobe InDesign', 'Editorial Layout'],
        en: {
          title: 'CAU/BR — INFORMES PUBLICITÁRIOS',
          subtitle: 'Magazine Advertising Reports & Grid Layout',
          categoryLabel: 'EDITORIAL DESIGN',
          era: '2015–2018 · CAMPAIGNS & PRINT',
          role: 'Junior Graphic Designer (Agência Comunica)',
          context:
            'National magazine advertising reports and election notices for the Brazilian Council of Architecture and Urbanism (CAU/BR), where dense regulatory copy had to stay structured and approachable in print.',
          approach:
            'Established a repeatable multi-column editorial grid layering architectural cityscapes beneath cool cyan washes, pairing clear headline alerts with crisp white content modules for rapid scanning.',
          outcome:
            'Delivered a consistent, high-legibility institutional print series built for nationwide magazine distribution.'
        },
        pt: {
          title: 'CAU/BR — INFORMES PUBLICITÁRIOS',
          subtitle: 'Diagramação Editorial & Anúncios em Revista',
          categoryLabel: 'DESIGN EDITORIAL',
          era: '2015–2018 · CAMPANHAS & IMPRESSO',
          role: 'Designer Gráfico Júnior (Agência Comunica)',
          context:
            'Série de informes publicitários e comunicados eleitorais em revista para o Conselho de Arquitetura e Urbanismo do Brasil (CAU/BR), onde textos regulatórios densos precisavam manter alta legibilidade.',
          approach:
            'Estruturou um grid editorial replicável em múltiplas colunas, combinando vistas arquitetônicas sob filtro ciano com chamadas diretas e blocos de leitura brancos de alto contraste.',
          outcome:
            'Entregou uma série impressa institucional coesa e de fácil escaneabilidade para veiculação nacional.'
        }
      }
    ],

    /* 3 Oversized Discipline Switcher Rows (matching Figma 10:148, 10:155, 10:156) */
    disciplines: [
      {
        id: 'uiux',
        index: '01',
        en: {
          primary: 'UI/UX',
          secondary: 'DESIGN',
          description:
            'Turning complex product flows into intuitive, high-contrast interfaces. From information architecture and reusable Figma design systems to motion prototypes and AI-accelerated live web builds.',
          deliverables: 'PRODUCT UI/UX · DESIGN SYSTEMS · PROTOTYPING · INTERACTION'
        },
        pt: {
          primary: 'UI/UX',
          secondary: 'DESIGN',
          description:
            'Transformando fluxos complexos em interfaces intuitivas e de alto contraste. Da arquitetura de informação e design systems no Figma a protótipos com motion e builds web interativos acelerados por IA.',
          deliverables: 'PRODUTO UI/UX · DESIGN SYSTEMS · PROTOTIPAÇÃO · INTERAÇÃO'
        }
      },
      {
        id: 'branding',
        index: '02',
        en: {
          primary: 'BRAND',
          secondary: 'IDENTITY',
          description:
            'Designing scalable visual systems anchored by distinctive geometric marks, disciplined typography, and clear guidelines built to perform across digital products, public institutions, and physical touchpoints.',
          deliverables: 'BRAND SYSTEMS · LOGOTYPES · GUIDELINES · ICONOGRAPHY'
        },
        pt: {
          primary: 'IDENTIDADE',
          secondary: 'VISUAL',
          description:
            'Criando sistemas visuais escaláveis com símbolos geométricos marcantes, tipografia rigorosa e diretrizes claras — preparados para produtos digitais, instituições públicas e aplicações físicas.',
          deliverables: 'SISTEMAS DE MARCA · LOGOTIPOS · MANUAIS · ICONOGRAFIA'
        }
      },
      {
        id: 'direction',
        index: '03',
        en: {
          primary: 'ART',
          secondary: 'DIRECTION',
          description:
            '12+ years directing campaigns, automotive launches, editorial systems, and large-format out-of-home pieces — bringing strict global brand governance and visual storytelling to every digital or print surface.',
          deliverables: 'CAMPAIGNS · GLOBAL GUIDELINES · EDITORIAL · OOH & PRINT'
        },
        pt: {
          primary: 'DIREÇÃO',
          secondary: 'DE ARTE',
          description:
            'Mais de 12 anos dirigindo campanhas, lançamentos automotivos, projetos editoriais e mídia exterior de grande formato — unindo governança de marca global e narrativa visual precisa.',
          deliverables: 'CAMPANHAS · GUIAS GLOBAIS · EDITORIAL · OOH & IMPRESSO'
        }
      }
    ],

    toolsList: ['FIGMA', 'ADOBE ILLUSTRATOR', 'ADOBE INDESIGN', 'ADOBE PHOTOSHOP', 'MOTION PROTOTYPING'],

    evolution: [
      {
        category: 'education',
        period: '2026',
        en: {
          role: 'UX & AI-Powered Product Design Certifications',
          org: 'Google · AI CERTs · IBM',
          detail: 'Google UX Design Certification, AI CERTs AI-Powered UI/UX Design Certification, and IBM Generative AI for UI/UX Design Certification — uniting user research, Figma systems, and AI-accelerated product workflows.'
        },
        pt: {
          role: 'Certificações em UX & Design de Produto com IA',
          org: 'Google · AI CERTs · IBM',
          detail: 'Google UX Design Certification, AI CERTs AI-Powered UI/UX Design Certification e IBM Generative AI for UI/UX Design Certification — integrando pesquisa com usuários, sistemas no Figma e fluxos de produto com IA.'
        }
      },
      {
        category: 'education',
        period: '2024 — 2026',
        en: {
          role: 'Postgraduate in Innovation & Agility',
          org: 'Gran Faculdade',
          detail: 'Specialization in agile product delivery, iterative discovery, cross-functional collaboration, and innovation frameworks for digital teams.'
        },
        pt: {
          role: 'Pós-Graduação em Inovação e Agilidade',
          org: 'Gran Faculdade',
          detail: 'Especialização em entrega ágil de produtos, descoberta iterativa, colaboração multidisciplinar e frameworks de inovação para times digitais.'
        }
      },
      {
        category: 'education',
        period: '2024 — 2026',
        en: {
          role: 'Postgraduate in Strategic Management',
          org: 'Gran Faculdade',
          detail: 'Specialization in business strategy, organizational alignment, metrics-driven prioritization, and connecting design decisions to measurable outcomes.'
        },
        pt: {
          role: 'Pós-Graduação em Gestão Estratégica',
          org: 'Gran Faculdade',
          detail: 'Especialização em estratégia de negócios, alinhamento organizacional, priorização orientada a métricas e conexão entre decisões de design e resultados.'
        }
      },
      {
        category: 'experience',
        period: '2019 — PRESENT',
        en: {
          period: '2019 — PRESENT',
          role: 'Art Director',
          org: 'Governo do Distrito Federal — SECOM',
          detail: 'Leading public-sector visual identity systems (CIC 2022, UnDF, Secretaria de Economia, Clube de Desconto, Fábrica Social) and cross-channel design governance across digital and institutional campaigns.'
        },
        pt: {
          period: '2019 — ATUAL',
          role: 'Diretor de Arte',
          org: 'Governo do Distrito Federal — SECOM',
          detail: 'Liderança de sistemas de identidade visual institucional (CIC 2022, UnDF, Secretaria de Economia, Clube de Desconto, Fábrica Social) e governança de design em campanhas digitais e multicanal.'
        }
      },
      {
        category: 'experience',
        period: '2017 — 2019',
        en: {
          role: 'Art Director',
          org: 'G3 Comunicação',
          detail: 'Directed automotive and retail campaigns under strict international brand guidelines, including Champion Volvo Novo XC60 OOH launches and Volvo Selekt editorial print systems.'
        },
        pt: {
          role: 'Diretor de Arte',
          org: 'G3 Comunicação',
          detail: 'Direção de arte para contas automotivas e varejo sob rigorosos guias globais de marca, incluindo o lançamento OOH do Volvo Novo XC60 e o sistema impresso Volvo Selekt.'
        }
      },
      {
        category: 'experience',
        period: '2016 — 2017',
        en: {
          role: 'Graphic Designer',
          org: 'Grupo Voetur',
          detail: 'Owned visual communication systems, corporate collateral, and multi-brand design deliverables across logistics and corporate travel business units.'
        },
        pt: {
          role: 'Designer Gráfico',
          org: 'Grupo Voetur',
          detail: 'Responsável por comunicação visual, materiais corporativos e entregas multimarca para as unidades de logística e viagens corporativas do grupo.'
        }
      },
      {
        category: 'experience',
        period: '2014 — 2016',
        en: {
          role: 'Junior Graphic Designer',
          org: 'Agência Comunica',
          detail: 'Structured multi-column editorial layouts, print production workflows, and national magazine advertising series for institutional clients including CAU/BR.'
        },
        pt: {
          role: 'Designer Gráfico Júnior',
          org: 'Agência Comunica',
          detail: 'Diagramação editorial em múltiplas colunas, produção gráfica e séries de informes em revistas nacionais para contas institucionais como o CAU/BR.'
        }
      },
      {
        category: 'education',
        period: '2010 — 2013',
        en: {
          role: 'B.A. in Advertising & Propaganda',
          org: 'UniCEUB (Centro Universitário de Brasília)',
          detail: 'Foundational training in visual communication, brand strategy, and art direction, complemented by early studio internships at Cáritas Brasileira, Escola Superior da DPU, and Hangar 20.'
        },
        pt: {
          role: 'Bacharelado em Publicidade e Propaganda',
          org: 'UniCEUB (Centro Universitário de Brasília)',
          detail: 'Formação em comunicação visual, estratégia de marca e direção de arte, complementada por estágios iniciais na Cáritas Brasileira, Escola Superior da DPU e Hangar 20.'
        }
      }
    ]
  };

  global.PORTFOLIO_DATA = PORTFOLIO_DATA;
})(window);
