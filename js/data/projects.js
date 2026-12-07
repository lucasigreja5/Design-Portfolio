/* ==========================================================================
   Lucas Igreja Portfolio — Structured Content, Copy & 9 Behance Projects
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
          eyebrowLeft: 'UI/UX & GRAPHIC DESIGN',
          eyebrowStatus: 'OPEN FOR WORK',
          eyebrowExp: '12+ YEARS',
          titleLine1: 'GRAPHIC CRAFT',
          titleLine2: 'MEETS DIGITAL UX',
          scrollCue: 'SCROLL TO EXPLORE ↓'
        },
        about: {
          heading: 'ABOUT',
          statement:
            'Graphic designer and art director since 2013, now expanding 12+ years of brand identity, editorial, and print craft into interactive UI/UX and motion-driven digital products — based in Brasília, Brazil.',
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
          heading: "HAVE A PROJECT IN MIND? LET'S DESIGN SOMETHING SHARP TOGETHER.",
          primaryBtn: 'GET IN CONTACT',
          copyEmail: 'COPY EMAIL · lucas.igreja@gmail.com'
        },
        footer: {
          bio: 'Graphic designer, art director & UI/UX designer based in Brasília, Brazil. Building visual identities and digital interfaces with clarity and motion.',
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
          evolutionSubtitle: '12+ years evolving from advertising & institutional art direction into modern UI/UX and motion design.',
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
          eyebrowLeft: 'UI/UX & DESIGN GRÁFICO',
          eyebrowStatus: 'DISPONÍVEL',
          eyebrowExp: '12+ ANOS',
          titleLine1: 'DESIGN GRÁFICO',
          titleLine2: '& PRODUTO DIGITAL',
          scrollCue: 'ROLE PARA EXPLORAR ↓'
        },
        about: {
          heading: 'SOBRE',
          statement:
            'Designer gráfico e diretor de arte desde 2013, expandindo mais de 12 anos em identidade visual, editorial e campanhas impressas para interfaces UI/UX e produtos digitais com movimento — baseado em Brasília, Brasil.',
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
          heading: 'TEM UM PROJETO EM MENTE? VAMOS CRIAR ALGO MARCANTE JUNTOS.',
          primaryBtn: 'ENTRAR EM CONTATO',
          copyEmail: 'COPIAR E-MAIL · lucas.igreja@gmail.com'
        },
        footer: {
          bio: 'Designer gráfico, diretor de arte e UI/UX designer baseado em Brasília, Brasil. Construindo identidades visuais e interfaces digitais com clareza e movimento.',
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
          evolutionSubtitle: 'Mais de 12 anos evoluindo da publicidade e direção de arte institucional para UI/UX e motion design.',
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
            type: 'video',
            src: 'assets/projects/videos/sonar-bsb-reel.mp4',
            mobileSrc: 'assets/projects/videos/sonar-bsb-reel-mobile.mp4',
            poster: 'assets/projects/sonar-bsb-mockup.png',
            labelEn: '01 · Editorial Showcase Reel',
            labelPt: '01 · Reel Editorial do Projeto'
          },
          {
            src: 'assets/projects/sonar-bsb-mockup.png',
            labelEn: '02 · 3D Product Mockup',
            labelPt: '02 · Mockup 3D do Produto'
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
        tools: ['Figma', 'Motion Prototyping', 'Gemini AI'],
        en: {
          title: 'SONAR BSB',
          subtitle: 'Techno Music Events Mobile App',
          categoryLabel: 'UI/UX & MOTION',
          era: '2026 · DIGITAL PRODUCT',
          role: 'Product & UI/UX Designer',
          context:
            'Built for an intermediate-to-advanced Figma UI/UX specialization, Sonar BSB solves underground electronic event discovery with clear hierarchy, rapid filtering, and energetic nightlife branding.',
          approach:
            'Paired a high-contrast indigo-to-neon-lime visual identity ("Frequency Found") with a clean, scannable light-mode event feed, custom shark-fin/soundwave iconography, and AI-assisted event copy.',
          outcome:
            'Delivered an end-to-end high-fidelity mobile prototype featuring interactive screen transitions, card micro-interactions, and cohesive product branding.'
        },
        pt: {
          title: 'SONAR BSB',
          subtitle: 'App Mobile de Eventos de Música Eletrônica',
          categoryLabel: 'UI/UX & MOTION',
          era: '2026 · PRODUTO DIGITAL',
          role: 'Designer de Produto & UI/UX',
          context:
            'Desenvolvido para uma especialização avançada em UI/UX no Figma, o Sonar BSB resolve a descoberta de eventos de música eletrônica com hierarquia clara, filtros rápidos e identidade marcante.',
          approach:
            'Combinou uma estética de alto contraste em índigo e verde-lima neon ("Frequency Found") com um feed claro e legível, ícone próprio de onda sonora e textos de eventos gerados com apoio de IA.',
          outcome:
            'Entregou um protótipo mobile completo em alta fidelidade com transições interativas, micro-interações e branding de produto coeso.'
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
            type: 'video',
            src: 'assets/projects/videos/olivias-coffee-reel.mp4',
            mobileSrc: 'assets/projects/videos/olivias-coffee-reel-mobile.mp4',
            poster: 'assets/projects/olivias-coffee-mockup.png',
            labelEn: '01 · Editorial Showcase Reel',
            labelPt: '01 · Reel Editorial do Projeto'
          },
          {
            src: 'assets/projects/olivias-coffee-mockup.png',
            labelEn: '02 · 3D Product Mockup',
            labelPt: '02 · Mockup 3D do Produto'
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
        tools: ['Figma', 'Mobile & Desktop UI', 'Interactive Web Build', 'Gemini AI'],
        en: {
          title: "OLIVIA'S COFFEE BEANS",
          subtitle: 'Eco-First Specialty Coffee E-Commerce',
          categoryLabel: 'UI/UX & WEB DESIGN',
          era: '2026 · DIGITAL PRODUCT',
          role: 'Product & UI/UX Designer',
          context:
            'Originally conceived as a cross-device Figma UI/UX prototype for an eco-first Brazilian specialty roastery, Olivia’s Coffee Beans was later expanded with AI-assisted engineering into a complete, live interactive storefront.',
          approach:
            'Built out from synchronized mobile and desktop wireframes into a forest-green glassmorphic web app combining custom photography, bilingual EN/PT and USD/BRL conversion, a 3-step roast match quiz, and live bag size, grind, and subscription pricing.',
          outcome:
            'Delivered a 7-SKU end-to-end e-commerce experience complete with rolling odometer totals, a Seed-to-Cup impact tracker, promo-code cart drawer, and simulated checkout.'
        },
        pt: {
          title: "OLIVIA'S COFFEE BEANS",
          subtitle: 'E-Commerce Mobile & Desktop de Café Especial',
          categoryLabel: 'UI/UX & WEB DESIGN',
          era: '2026 · PRODUTO DIGITAL',
          role: 'Designer de Produto & UI/UX',
          context:
            'Concebido originalmente como um protótipo de UI/UX multiplataforma no Figma para uma torrefação brasileira sustentável, o Olívia’s Coffee Beans foi expandido com apoio de IA em uma loja web interativa completa.',
          approach:
            'Evoluiu de wireframes mobile e desktop sincronizados para uma aplicação com estética glassmórfica em verde-floresta, trazendo alternância bilíngue EN/PT e USD/BRL, quiz de recomendação em 3 etapas e configurador de moagem, peso e assinatura.',
          outcome:
            'Entregou uma experiência de e-commerce ponta a ponta com 7 produtos, totais animados, rastreador de impacto Semente-à-Xícara, gaveta de carrinho com cupons e checkout simulado.'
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
        gallery: [
          {
            src: 'assets/projects/gdf-cic-mockup.png',
            labelEn: '01 · Stationery Suite Mockup',
            labelPt: '01 · Mockup de Papelaria'
          },
          {
            src: 'assets/projects/behance/gdf-cic/01-brand-board.png',
            labelEn: '02 · Identity Presentation Board',
            labelPt: '02 · Prancha de Identidade'
          }
        ],
        coverStyle: 'gdf-cic',
        tools: ['Adobe Illustrator', 'Brand Strategy', 'Typography'],
        en: {
          title: 'GDF — CAPITAL IBERO-AMERICANA DAS CULTURAS',
          subtitle: 'Ibero-American Capital of Cultures (CIC 2022) Identity',
          categoryLabel: 'BRAND IDENTITY',
          era: '2019–2022 · BRAND SYSTEMS',
          role: 'Art Director (GDF / SECOM)',
          context:
            'Created for Brasília’s 2022 tenure as the UCCI Ibero-American Capital of Cultures (CIC 2022), coordinated by the Secretariat of Culture and Creative Economy, the Office of International Affairs, and the GDF Curatorial Committee.',
          approach:
            'Paired the bold BSB 2022 typographic block with a modular geometric tile band inspired by Athos Bulcão’s panels, rendered in a contemporary blue-and-white palette aligned with the capital’s architectural heritage.',
          outcome:
            'Selected as the winning official emblem across horizontal, stacked, positive, and negative lockups for cultural programming and international institutional communications.'
        },
        pt: {
          title: 'GDF — CAPITAL IBERO-AMERICANA DAS CULTURAS',
          subtitle: 'Identidade da Capital Ibero-Americana das Culturas (CIC 2022)',
          categoryLabel: 'IDENTIDADE VISUAL',
          era: '2019–2022 · SISTEMAS DE MARCA',
          role: 'Diretor de Arte (GDF / SECOM)',
          context:
            'Criada para o título de Brasília como Capital Ibero-Americana das Culturas 2022 (UCCI / CIC 2022), sob coordenação da Secretaria de Cultura e Economia Criativa, Escritório de Assuntos Internacionais e Comitê Curatorial do GDF.',
          approach:
            'Combinou a sigla BSB associada ao ano 2022 a uma faixa modular geométrica inspirada nos painéis de Athos Bulcão, com tipografia moderna e paleta em azul e branco conectada à arquitetura da capital.',
          outcome:
            'Escolhida como marca oficial vencedora em versões horizontal, vertical, positiva e negativa para a programação cultural e comunicação institucional internacional.'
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
        gallery: [
          {
            src: 'assets/projects/gdf-undf-mockup.png',
            labelEn: '01 · Stationery Suite Mockup',
            labelPt: '01 · Mockup de Papelaria'
          },
          {
            src: 'assets/projects/behance/gdf-undf/01-brand-board.png',
            labelEn: '02 · Identity Presentation Board',
            labelPt: '02 · Prancha de Identidade'
          }
        ],
        coverStyle: 'gdf-undf',
        tools: ['Adobe Illustrator', 'Brand Strategy', 'Typography'],
        en: {
          title: 'GDF — UNDF',
          subtitle: 'Universidade do Distrito Federal Visual Identity',
          categoryLabel: 'BRAND IDENTITY',
          era: '2019–2022 · BRAND SYSTEMS',
          role: 'Art Director (GDF / SECOM)',
          context:
            'Creation of the founding brand mark for the newly established public university of the Federal District (UnDF / FUNAB), requiring civic gravitas and academic forward-thinking.',
          approach:
            'Constructed three forward-pointing geometric chevron/diamond modules graduating from deep navy to sky blue—symbolizing progression, knowledge, and public pillars—paired with authoritative sans-serif lettering.',
          outcome:
            'Adopted as an enduring institutional identity built for digital portals, campus signage, and academic publications.'
        },
        pt: {
          title: 'GDF — UNDF',
          subtitle: 'Identidade Visual da Universidade do Distrito Federal',
          categoryLabel: 'IDENTIDADE VISUAL',
          era: '2019–2022 · SISTEMAS DE MARCA',
          role: 'Diretor de Arte (GDF / SECOM)',
          context:
            'Criação da marca fundadora para a Universidade do Distrito Federal (UnDF / FUNAB), exigindo solidez institucional e visão acadêmica contemporânea.',
          approach:
            'Estruturada com três módulos geométricos em chevron apontando à frente — do azul-marinho ao azul-celeste — simbolizando avanço, ensino e pilares públicos junto a tipografia sem serifa.',
          outcome:
            'Consolidada como identidade oficial preparada para portais digitais, sinalização de campus e materiais acadêmicos.'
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
          categoryLabel: 'BRAND IDENTITY',
          era: '2019–2022 · BRAND SYSTEMS',
          role: 'Art Director (GDF / SECOM)',
          context:
            'Unifying the public visual identity for the Federal District Secretariat of Economy across fiscal transparency portals and citizen services.',
          approach:
            'Embedded the distinctive crossed arrows of the regional flag inside a bold cobalt-blue spherical emblem, balancing civic heritage with clean modern corporate geometry.',
          outcome:
            'Delivered a clear, high-contrast emblem engineered to remain legible from micro-favicons to large institutional press backdrops.'
        },
        pt: {
          title: 'GDF — SECRETARIA DE ECONOMIA',
          subtitle: 'Marca Institucional da Secretaria de Economia',
          categoryLabel: 'IDENTIDADE VISUAL',
          era: '2019–2022 · SISTEMAS DE MARCA',
          role: 'Diretor de Arte (GDF / SECOM)',
          context:
            'Unificação da identidade visual pública para a Secretaria de Economia do DF em portais de transparência fiscal e serviços ao cidadão.',
          approach:
            'Integrou a cruz de Brasília em verde e amarelo dentro de um emblema esférico azul-cobalto, equilibrando simbolismo cívico e geometria institucional limpa.',
          outcome:
            'Entregou um símbolo de alto contraste projetado para máxima legibilidade de favicons digitais a painéis institucionais.'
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
            'Launched in 2020 by the Secretariat of Economy, this benefits program needed an approachable, recognizable brand and social media communication kit.',
          approach:
            'Combined overlapping shopping-bag silhouettes in warm orange and dual blues that form a subtle friendly smile, paired with friendly geometric typography.',
          outcome:
            'Rolled out across partner retail badges and public social campaigns with immediate visual clarity.'
        },
        pt: {
          title: 'GDF — CLUBE DE DESCONTO',
          subtitle: 'Identidade e Comunicação do Clube do Servidor',
          categoryLabel: 'MARCA & CAMPANHA',
          era: '2019–2022 · SISTEMAS DE MARCA',
          role: 'Diretor de Arte (GDF / SECOM)',
          context:
            'Lançado em 2020 pela Secretaria de Economia, o programa de benefícios precisava de uma marca acessível e peças de comunicação para redes sociais.',
          approach:
            'Uniu sacolas sobrepostas em laranja e dois tons de azul que formam um sorriso sutil, acompanhadas de tipografia limpa e acolhedora.',
          outcome:
            'Aplicado em selos de estabelecimentos parceiros e campanhas digitais com reconhecimento imediato.'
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
            'Commissioned via SECOM for the 2019–2022 administration to modernize the visual identity of Fábrica Social, a public vocational training program.',
          approach:
            'Transformed industrial gear geometry into an uplifting factory silhouette with interlocking cobalt gears and a warm amber smokestack symbolizing collective effort and craftsmanship.',
          outcome:
            'Refreshed signage, certificates, and public communications with an optimistic, human-centered mark.'
        },
        pt: {
          title: 'GDF — FÁBRICA SOCIAL',
          subtitle: 'Redesign da Marca do Centro de Capacitação',
          categoryLabel: 'REBRANDING',
          era: '2019–2022 · SISTEMAS DE MARCA',
          role: 'Diretor de Arte (GDF / SECOM)',
          context:
            'Solicitado via SECOM para a gestão 2019–2022 com o objetivo de modernizar a identidade do programa de capacitação profissional Fábrica Social.',
          approach:
            'Transformou engrenagens industriais em uma silhueta de fábrica com chaminé em degradê âmbar, simbolizando trabalho coletivo e qualificação.',
          outcome:
            'Renovou certificados, fachadas e comunicação institucional com uma marca humana e contemporânea.'
        }
      },
      {
        id: 'volvo-xc60',
        visible: true,
        index: '08',
        category: 'editorial',
        year: '2018',
        behanceUrl: 'https://www.behance.net/gallery/116386015/Champion-Volvo-Novo-XC60',
        image: 'assets/projects/volvo-xc60-mockup.png',
        gallery: [
          {
            src: 'assets/projects/volvo-xc60-mockup.png',
            labelEn: '01 · Campaign Print Mockup',
            labelPt: '01 · Mockup de Campanha Impressa'
          },
          {
            src: 'assets/projects/behance/volvo-xc60/01-ooh-campaign.png',
            labelEn: '02 · Monumental OOH Artwork',
            labelPt: '02 · Peça OOH Monumental'
          }
        ],
        coverStyle: 'volvo-xc60',
        tools: ['Adobe Photoshop', 'Adobe Illustrator', 'OOH Print'],
        en: {
          title: 'CHAMPION VOLVO — NOVO XC60',
          subtitle: 'Launch Campaign & Monumental Building Banner',
          categoryLabel: 'OOH & ADVERTISING',
          era: '2015–2018 · CAMPAIGNS & PRINT',
          role: 'Art Director (G3 Comunicação)',
          context:
            '2018 regional launch campaign for the next-generation Volvo XC60, spanning dealership collateral and a monumental outdoor building banner (empena) at Park Shopping.',
          approach:
            'Balanced moody slate-gray automotive photography along winding mountain roads with bold condensed headline lockups ("O carro que dirige com você") adhering strictly to Volvo global brand guidelines.',
          outcome:
            'High-impact urban OOH visibility capturing Volvo safety innovation and Scandinavian restraint.'
        },
        pt: {
          title: 'CHAMPION VOLVO — NOVO XC60',
          subtitle: 'Campanha de Lançamento & Empena Monumental',
          categoryLabel: 'OOH & PUBLICIDADE',
          era: '2015–2018 · CAMPANHAS & IMPRESSO',
          role: 'Diretor de Arte (G3 Comunicação)',
          context:
            'Campanha de lançamento regional 2018 para a nova geração do Volvo XC60, incluindo peças de concessionária e grande empena no Park Shopping.',
          approach:
            'Equilibrou fotografia automotiva em tons de ardósia com tipografia condensada de impacto ("O carro que dirige com você"), seguindo rigorosamente o guia global da Volvo.',
          outcome:
            'Forte presença urbana em mídia exterior destacando inovação em segurança e sofisticação escandinava.'
        }
      },
      {
        id: 'volvo-selekt',
        visible: true,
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
        tools: ['Adobe Photoshop', 'Adobe InDesign', 'Print Flyer'],
        en: {
          title: 'CHAMPION VOLVO — BRASÍLIA DESIGN',
          subtitle: 'Volvo Selekt Print Campaign & Architectural Framing',
          categoryLabel: 'PRINT & ART DIRECTION',
          era: '2015–2018 · CAMPAIGNS & PRINT',
          role: 'Art Director (G3 Comunicação)',
          context:
            'Print advertising piece for Champion Volvo Selekt pre-owned vehicles connecting Scandinavian automotive engineering with UNESCO Creative City of Design landmarks.',
          approach:
            'Staged an obsidian Volvo SUV in front of the sculptural white National Museum dome under clean daylight skies, framing the vehicle with minimal typography and clean grid spacing.',
          outcome:
            'Created a signature editorial print flyer that elevated certified pre-owned offerings into luxury brand storytelling.'
        },
        pt: {
          title: 'CHAMPION VOLVO — BRASÍLIA DESIGN',
          subtitle: 'Campanha Impressa Volvo Selekt & Arquitetura',
          categoryLabel: 'IMPRESSO & DIREÇÃO DE ARTE',
          era: '2015–2018 · CAMPANHAS & IMPRESSO',
          role: 'Diretor de Arte (G3 Comunicação)',
          context:
            'Peça publicitária impressa para seminovos Champion Volvo Selekt conectando o design escandinavo ao título de Cidade Criativa do Design da UNESCO.',
          approach:
            'Enquadrou o SUV preto diante da cúpula branca do Museu Nacional sob céu aberto, mantendo tipografia minimalista e grade editorial limpa.',
          outcome:
            'Elevou a comunicação de seminovos certificados ao padrão editorial de marca premium.'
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
            'Series of informative print magazine spreads and election announcements for the Brazilian Council of Architecture and Urbanism (CAU/BR).',
          approach:
            'Layered architectural cityscapes under cool cyan overlays, establishing crisp typographic contrast between headline alerts and structured multi-column white editorial copy boxes.',
          outcome:
            'Delivered clear, readable institutional print layouts built for nationwide magazine distribution.'
        },
        pt: {
          title: 'CAU/BR — INFORMES PUBLICITÁRIOS',
          subtitle: 'Diagramação Editorial & Anúncios em Revista',
          categoryLabel: 'DESIGN EDITORIAL',
          era: '2015–2018 · CAMPANHAS & IMPRESSO',
          role: 'Designer Gráfico Júnior (Agência Comunica)',
          context:
            'Série de informes publicitários e comunicados eleitorais impressos para o Conselho de Arquitetura e Urbanismo do Brasil (CAU/BR).',
          approach:
            'Aplicou vistas urbanas sob filtro azul-celeste com títulos diretos e caixas de texto editorial em múltiplas colunas de alta legibilidade.',
          outcome:
            'Entregou layouts institucionais claros e organizados para veiculação em revistas nacionais.'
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
            'Translating complex flows into clean, high-contrast digital interfaces. From structural wireframes and design tokens to interactive Figma mobile & desktop prototypes engineered with motion.',
          deliverables: 'FIGMA SYSTEMS · PROTOTYPING · RESPONSIVE UI · MOTION'
        },
        pt: {
          primary: 'UI/UX',
          secondary: 'DESIGN',
          description:
            'Traduzindo fluxos complexos em interfaces digitais claras e de alto contraste. De wireframes estruturais e tokens de design a protótipos interativos mobile e desktop no Figma.',
          deliverables: 'SISTEMAS NO FIGMA · PROTÓTIPOS · UI RESPONSIVO · MOTION'
        }
      },
      {
        id: 'branding',
        index: '02',
        en: {
          primary: 'BRAND',
          secondary: 'IDENTITY',
          description:
            'Building institutional and commercial visual systems anchored in memorable geometric marks, disciplined typography, and scalable guidelines across public portals, signage, and campaigns.',
          deliverables: 'LOGOTYPES · BRAND GUIDELINES · VISUAL SYSTEMS · ICONOGRAPHY'
        },
        pt: {
          primary: 'IDENTIDADE',
          secondary: 'VISUAL',
          description:
            'Construindo sistemas de identidade visual institucionais e comerciais com símbolos geométricos memoráveis, tipografia rigorosa e aplicação consistente em portais e campanhas.',
          deliverables: 'LOGOTIPOS · MANUAIS DE MARCA · SISTEMAS VISUAIS · ICONOGRAFIA'
        }
      },
      {
        id: 'direction',
        index: '03',
        en: {
          primary: 'ART',
          secondary: 'DIRECTION',
          description:
            'Over a decade directing advertising campaigns, automotive launches, editorial publications, and large-format out-of-home pieces where visual storytelling meets exacting print craft.',
          deliverables: 'CAMPAIGNS · OOH & EMPENAS · EDITORIAL LAYOUT · PHOTO DIRECTION'
        },
        pt: {
          primary: 'DIREÇÃO',
          secondary: 'DE ARTE',
          description:
            'Mais de uma década dirigindo campanhas publicitárias, lançamentos automotivos, peças editoriais e mídia exterior de grande formato unindo narrativa visual e rigor técnico.',
          deliverables: 'CAMPANHAS · MÍDIA OOH · DIAGRAMAÇÃO EDITORIAL · DIREÇÃO VISUAL'
        }
      }
    ],

    toolsList: ['FIGMA', 'ADOBE ILLUSTRATOR', 'ADOBE INDESIGN', 'ADOBE PHOTOSHOP', 'MOTION PROTOTYPING'],

    evolution: [
      {
        category: 'education',
        period: '2026',
        en: {
          role: 'UI/UX & Digital Product Craft',
          org: 'Figma Specializations & Independent Practice',
          detail: 'Mastered end-to-end mobile/desktop prototyping, component systems, motion choreography, and AI-assisted UX workflows (Sonar BSB, Olivia’s Coffee Beans).'
        },
        pt: {
          role: 'Especialização em UI/UX & Produto Digital',
          org: 'Especializações Figma & Prática Independente',
          detail: 'Aprofundamento em prototipação mobile/desktop ponta a ponta, componentização, motion e fluxos assistidos por IA (Sonar BSB, Olivia’s Coffee Beans).'
        }
      },
      {
        category: 'experience',
        period: '2019 — PRESENT',
        en: {
          period: '2019 — PRESENT',
          role: 'Art Director',
          org: 'Governo do Distrito Federal — SECOM',
          detail: 'Leading public-sector brand identities (UnDF, Secretaria de Economia, Clube de Desconto, Fábrica Social) and cross-channel government communication.'
        },
        pt: {
          period: '2019 — ATUAL',
          role: 'Diretor de Arte',
          org: 'Governo do Distrito Federal — SECOM',
          detail: 'Liderança na criação de identidades institucionais (UnDF, Secretaria de Economia, Clube de Desconto, Fábrica Social) e comunicação multicanal.'
        }
      },
      {
        category: 'experience',
        period: '2017 — 2019',
        en: {
          role: 'Art Director',
          org: 'G3 Comunicação',
          detail: 'Directed automotive and retail advertising campaigns including Champion Volvo Novo XC60 OOH launches and Volvo Selekt print systems.'
        },
        pt: {
          role: 'Diretor de Arte',
          org: 'G3 Comunicação',
          detail: 'Direção de arte para campanhas automotivas e varejo, incluindo o lançamento OOH do Volvo Novo XC60 e peças impressas Volvo Selekt.'
        }
      },
      {
        category: 'experience',
        period: '2016 — 2017',
        en: {
          role: 'Graphic Designer',
          org: 'Grupo Voetur',
          detail: 'Visual communication, corporate collateral, and multi-brand design across logistics and tourism business units.'
        },
        pt: {
          role: 'Designer Gráfico',
          org: 'Grupo Voetur',
          detail: 'Comunicação visual, materiais corporativos e peças institucionais para as unidades de logística e turismo do grupo.'
        }
      },
      {
        category: 'experience',
        period: '2014 — 2016',
        en: {
          role: 'Junior Graphic Designer',
          org: 'Agência Comunica',
          detail: 'Editorial layouts, print production, and advertising reports for institutional accounts such as CAU/BR.'
        },
        pt: {
          role: 'Designer Gráfico Júnior',
          org: 'Agência Comunica',
          detail: 'Diagramação editorial, produção gráfica e informes publicitários para contas institucionais como o CAU/BR.'
        }
      },
      {
        category: 'education',
        period: '2010 — 2013',
        en: {
          role: 'B.A. in Advertising & Propaganda',
          org: 'UniCEUB (Centro Universitário de Brasília)',
          detail: 'Graduated in 2013 with earlier trainee experience at Cáritas Brasileira, Escola Superior da DPU, and Hangar 20.'
        },
        pt: {
          role: 'Bacharelado em Publicidade e Propaganda',
          org: 'UniCEUB (Centro Universitário de Brasília)',
          detail: 'Formado em 2013, após estágios iniciais na Cáritas Brasileira, Escola Superior da DPU e Hangar 20.'
        }
      }
    ]
  };

  global.PORTFOLIO_DATA = PORTFOLIO_DATA;
})(window);
