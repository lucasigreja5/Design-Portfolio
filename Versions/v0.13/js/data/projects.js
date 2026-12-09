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
            "I'm Lucas, a product and UI/UX designer with over 12 years of experience in branding and art direction. I like making complicated things feel obvious—whether that's an app flow, a visual identity, or a prototype brought to life with code and AI. Based in Brasília, working with teams everywhere.",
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
          heading: 'HAVE A PROJECT OR ROLE IN MIND? LET’S TALK.',
          primaryBtn: 'GET IN CONTACT',
          copyEmail: 'COPY EMAIL · lucas.igreja@gmail.com'
        },
        footer: {
          bio: 'Product & UI/UX Designer with 12+ years in branding and art direction. Making complex products and visual systems feel clear.',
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
          expandSlide: 'Expand slide fullscreen',
          lightboxClose: 'Close fullscreen view',
          zoomIn: 'Zoom in',
          zoomOut: 'Zoom out',
          zoomReset: 'Reset zoom',
          lightboxHint: 'CLICK IMAGE TO ZOOM · DRAG TO PAN · ← / → NAVIGATE',
          lightboxHintMobile: 'DOUBLE-TAP OR PINCH TO ZOOM · SWIPE TO NAVIGATE',
          evolutionTitle: 'CAREER EVOLUTION · 2013–2026',
          evolutionSubtitle: 'Over 12 years moving from print and institutional brand systems into end-to-end UI/UX and interactive product design.',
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
            'Sou o Lucas, designer de produto e UI/UX com mais de 12 anos entre identidade visual e direção de arte. Gosto de fazer coisas complexas parecerem simples — seja um fluxo de aplicativo, uma identidade visual ou um protótipo levado ao código com IA. Em Brasília, trabalhando com times de qualquer lugar.',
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
          heading: 'TEM UM PROJETO OU UMA VAGA EM MENTE? VAMOS CONVERSAR.',
          primaryBtn: 'ENTRAR EM CONTATO',
          copyEmail: 'COPIAR E-MAIL · lucas.igreja@gmail.com'
        },
        footer: {
          bio: 'Designer de Produto & UI/UX com mais de 12 anos em branding e direção de arte. Tornando produtos complexos e sistemas visuais mais claros.',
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
          expandSlide: 'Ampliar slide em tela cheia',
          lightboxClose: 'Fechar tela cheia',
          zoomIn: 'Aumentar zoom',
          zoomOut: 'Diminuir zoom',
          zoomReset: 'Resetar zoom',
          lightboxHint: 'CLIQUE NA IMAGEM PARA ZOOM · ARRASTE · ← / → NAVEGAR',
          lightboxHintMobile: 'TOQUE DUPLO OU PINÇA PARA ZOOM · DESLIZE PARA NAVEGAR',
          evolutionTitle: 'EVOLUÇÃO PROFISSIONAL · 2013–2026',
          evolutionSubtitle: 'Mais de 12 anos passando por impresso e sistemas de marca institucionais até o design de produto e UI/UX ponta a ponta.',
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
            src: 'assets/projects/behance/sonar-bsb/board-01-onboarding-discovery.png',
            mobileSrc: 'assets/projects/behance/sonar-bsb/board-01-onboarding-discovery-mobile.png',
            labelEn: '03 · Onboarding & Live Discovery',
            labelPt: '03 · Onboarding & Descoberta ao Vivo'
          },
          {
            src: 'assets/projects/behance/sonar-bsb/board-02-event-checkout.png',
            mobileSrc: 'assets/projects/behance/sonar-bsb/board-02-event-checkout-mobile.png',
            labelEn: '04 · Event Details & Checkout Flow',
            labelPt: '04 · Detalhes do Evento & Checkout'
          },
          {
            src: 'assets/projects/behance/sonar-bsb/board-03-etickets-system.png',
            mobileSrc: 'assets/projects/behance/sonar-bsb/board-03-etickets-system-mobile.png',
            labelEn: '05 · Digital E-Tickets & UI System',
            labelPt: '05 · E-Tickets Digitais & Sistema Visual'
          }
        ],
        coverStyle: 'sonar-bsb',
        tools: ['Figma', 'Google Gemini', 'Google Antigravity'],
        en: {
          title: 'SONAR BSB',
          subtitle: 'Underground Music Discovery & E-Ticketing App',
          categoryLabel: 'PRODUCT & UI/UX',
          era: '2026 · DIGITAL PRODUCT',
          role: 'Product & UI/UX Designer',
          context:
            'Finding underground electronic nights in Brasília usually means digging through Instagram stories, messaging groups, and half-broken ticket links. I wanted one place where people could actually discover a lineup, grab a ticket in seconds, and pull up their QR pass at the door.',
          approach:
            'Most nightlife apps default to dark, cluttered screens that get hard to read in a hurry. I went the opposite way: a crisp light-mode feed paired with deep indigo and electric lime so the energy still hits, backed by custom soundwave icons and reusable Figma components for every step from onboarding to payment.',
          outcome:
            'Instead of stopping at static slides, I used AI-assisted coding to turn the Figma prototype into a working web app. You can browse events, filter by sound, run through checkout, and open your QR e-ticket right in the browser.'
        },
        pt: {
          title: 'SONAR BSB',
          subtitle: 'App Mobile de Eventos & E-Ticketing',
          categoryLabel: 'PRODUTO & UI/UX',
          era: '2026 · PRODUTO DIGITAL',
          role: 'Product & UI/UX Designer',
          context:
            'Encontrar festas de música eletrônica em Brasília geralmente significa garimpar stories no Instagram, grupos de mensagem e links quebrados de ingresso. Eu queria um só lugar para descobrir a programação, comprar em segundos e abrir o QR Code direto na portaria.',
          approach:
            'A maioria dos apps noturnos aposta em telas escuras e carregadas, difíceis de ler na pressa. Fui pelo caminho oposto: um feed claro e direto, combinado com índigo profundo e verde-lima para manter a energia da cena, com ícones próprios de onda sonora e componentes reutilizáveis no Figma do login ao pagamento.',
          outcome:
            'Em vez de parar em telas estáticas, usei desenvolvimento assistido por IA para transformar o protótipo do Figma em uma build web funcional. Dá para explorar eventos, filtrar por estilo, simular o checkout e abrir o ingresso com QR Code direto no navegador.'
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
            src: 'assets/projects/behance/olivias-coffee/board-01-storefront-catalog.png',
            mobileSrc: 'assets/projects/behance/olivias-coffee/board-01-storefront-catalog-mobile.png',
            labelEn: '03 · Storefront Hero & Roast Catalog',
            labelPt: '03 · Hero da Loja & Catálogo de Torras'
          },
          {
            src: 'assets/projects/behance/olivias-coffee/board-02-quiz-configurator.png',
            mobileSrc: 'assets/projects/behance/olivias-coffee/board-02-quiz-configurator-mobile.png',
            labelEn: '04 · Barista Quiz & Bag Configurator',
            labelPt: '04 · Quiz de Café & Configurador'
          },
          {
            src: 'assets/projects/behance/olivias-coffee/board-03-responsive-checkout.png',
            mobileSrc: 'assets/projects/behance/olivias-coffee/board-03-responsive-checkout-mobile.png',
            labelEn: '05 · Responsive Mobile & Live Checkout',
            labelPt: '05 · Experiência Mobile & Checkout'
          }
        ],
        coverStyle: 'olivias-coffee',
        tools: ['Figma', 'Adobe Illustrator', 'Google Gemini', 'Google Antigravity'],
        en: {
          title: "OLIVIA'S COFFEE BEANS",
          subtitle: 'Specialty Coffee E-Commerce & Subscription Storefront',
          categoryLabel: 'PRODUCT & E-COMMERCE',
          era: '2026 · DIGITAL PRODUCT',
          role: 'Product & UI/UX Designer',
          context:
            "Buying specialty coffee online gets complicated fast. Between roast levels, grind sizes, and subscription intervals, most people just guess and hope for the best. I designed Olivia's to make choosing a bag feel closer to talking with a good barista.",
          approach:
            'I built matching mobile and desktop layouts in Figma around warm forest greens and editorial photography. A 3-step quiz narrows down the right roast in under a minute, language and currency switch instantly between EN/PT and USD/BRL, and prices update live as you tweak bag weight, grind, or recurring delivery.',
          outcome:
            'I took the designs straight into a live interactive storefront with AI assistance—complete with 7 coffees, real-time pricing, a Seed-to-Cup impact tracker, a slide-over cart with promo codes, and a full simulated checkout.'
        },
        pt: {
          title: "OLIVIA'S COFFEE BEANS",
          subtitle: 'E-Commerce & Assinatura de Café Especial',
          categoryLabel: 'PRODUTO & E-COMMERCE',
          era: '2026 · PRODUTO DIGITAL',
          role: 'Product & UI/UX Designer',
          context:
            "Comprar café especial online complica rápido. Entre perfis de torra, tipos de moagem e planos de assinatura, muita gente acaba escolhendo no chute. Desenhei o Olivia's para fazer a escolha do pacote parecer mais com uma boa conversa com um barista.",
          approach:
            'Criei layouts sincronizados para mobile e desktop no Figma com tons de verde-floresta e fotografia editorial. Um quiz em 3 passos indica a torra certa em segundos, idioma e moeda alternam na hora entre EN/PT e USD/BRL, e o valor atualiza ao vivo conforme o peso, a moagem ou a assinatura.',
          outcome:
            'Levei o projeto direto do Figma para uma loja web interativa ao vivo com apoio de IA, reunindo 7 cafés, cálculo dinâmico de preço, rastreador de impacto Semente-à-Xícara, gaveta de carrinho com cupons e checkout simulado completo.'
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
            mobileSrc: 'assets/projects/behance/gdf-cic/02-concept-exploration-mobile.png',
            labelEn: '03 · Concept Exploration — Cobogó vs. Athos Bulcão',
            labelPt: '03 · Exploração Conceitual — Cobogó vs. Athos Bulcão'
          },
          {
            src: 'assets/projects/behance/gdf-cic/03-brand-system-lockups.png',
            mobileSrc: 'assets/projects/behance/gdf-cic/03-brand-system-lockups-mobile.png',
            labelEn: '04 · Official Brand System & Lockups',
            labelPt: '04 · Sistema Oficial e Assinaturas'
          },
          {
            src: 'assets/projects/behance/gdf-cic/04-cultural-applications.png',
            mobileSrc: 'assets/projects/behance/gdf-cic/04-cultural-applications-mobile.png',
            labelEn: '05 · Pattern System & Cultural Rollout',
            labelPt: '05 · Padrão Gráfico e Aplicações Culturais'
          }
        ],
        coverStyle: 'gdf-cic',
        tools: ['Adobe Illustrator', 'Adobe InDesign'],
        en: {
          title: 'GDF — CAPITAL IBERO-AMERICANA DAS CULTURAS',
          subtitle: 'Official Visual Identity System (CIC 2022)',
          categoryLabel: 'BRAND SYSTEM',
          era: '2019–2022 · BRAND SYSTEMS',
          role: 'Art Director (GDF / SECOM)',
          context:
            'When Brasília was named the 2022 Ibero-American Capital of Cultures, the city needed one visual identity that could live across film festivals, book fairs, concerts, museum shows, and embassy events all year long.',
          approach:
            "I pitched two directions rooted in Brasília's modernist architecture: a fine geometric grid inspired by concrete cobogó blocks, and a bolder option pairing a heavy BSB 2022 wordmark with a blue-and-white tile strip nodding to Athos Bulcão.",
          outcome:
            'The curatorial committee picked the Athos Bulcão direction. Its four positive and reversed lockups and modular tile band held up everywhere—from street banners and stage graphics to tote bags, curatorial badges, and exhibition catalogs.'
        },
        pt: {
          title: 'GDF — CAPITAL IBERO-AMERICANA DAS CULTURAS',
          subtitle: 'Sistema de Identidade Visual Oficial (CIC 2022)',
          categoryLabel: 'SISTEMA DE MARCA',
          era: '2019–2022 · SISTEMAS DE MARCA',
          role: 'Diretor de Arte (GDF / SECOM)',
          context:
            'Quando Brasília recebeu o título de Capital Ibero-Americana das Culturas 2022, a cidade precisava de uma identidade visual capaz de acompanhar mostras de cinema, feiras do livro, shows, exposições e eventos diplomáticos o ano inteiro.',
          approach:
            'Apresentei duas rotas inspiradas na arquitetura modernista da cidade: um estudo linear baseado nos cobogós de concreto e uma proposta mais marcante, juntando o bloco BSB 2022 a uma faixa de azulejos em azul e branco em homenagem a Athos Bulcão.',
          outcome:
            'O comitê curatorial escolheu a rota de Athos Bulcão. As quatro versões positivas e negativas e a faixa modular funcionaram em tudo — de banners urbanos e cenografia a ecobags, credenciais curatoriais e catálogos de exposição.'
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
            mobileSrc: 'assets/projects/behance/gdf-undf/02-evolution-board-mobile.png',
            labelEn: '03 · Brand Evolution (FUNAB → UnAD → UnDF)',
            labelPt: '03 · Evolução da Marca (FUNAB → UnAD → UnDF)'
          },
          {
            src: 'assets/projects/behance/gdf-undf/03-manual-guidelines.png',
            mobileSrc: 'assets/projects/behance/gdf-undf/03-manual-guidelines-mobile.png',
            labelEn: '04 · Brand Manual — Grid, Palette & Typography',
            labelPt: '04 · Manual da Marca — Grid, Cores & Tipografia'
          },
          {
            src: 'assets/projects/behance/gdf-undf/04-merch-showcase.jpg',
            mobileSrc: 'assets/projects/behance/gdf-undf/04-merch-showcase-mobile.png',
            labelEn: '05 · Institutional Apparel & Merchandise',
            labelPt: '05 · Vestuário & Produtos Institucionais'
          }
        ],
        coverStyle: 'gdf-undf',
        tools: ['Adobe Illustrator', 'Adobe InDesign', 'Adobe Photoshop'],
        en: {
          title: 'GDF — UNDF',
          subtitle: 'Brand Evolution, Guidelines & Rollout (FUNAB → UnAD → UnDF)',
          categoryLabel: 'BRAND SYSTEM',
          era: '2019–2022 · BRAND SYSTEMS',
          role: 'Art Director (GDF / SECOM)',
          context:
            "Real branding projects rarely move in a straight line. This one started as a rebrand for FUNAB, went through several logo studies, briefly became UnAD, and finally settled as UnDF—the Federal District's public university.",
          approach:
            'Early rounds tested isometric books and geometric mosaics before I stripped it back to something built to last: three forward-pointing chevrons in layered civic blues that stay sharp at any size.',
          outcome:
            'Once the mark was approved, I put together the brand manual and rolled it out across everyday campus life—folders, A4 letterheads, envelopes, ID badges, business cards, and embroidered caps, polos, and hoodies.'
        },
        pt: {
          title: 'GDF — UNDF',
          subtitle: 'Evolução de Marca, Manual & Papelaria (FUNAB → UnAD → UnDF)',
          categoryLabel: 'SISTEMA DE MARCA',
          era: '2019–2022 · SISTEMAS DE MARCA',
          role: 'Diretor de Arte (GDF / SECOM)',
          context:
            'Projetos reais de marca raramente seguem uma linha reta. Este começou como o redesign da FUNAB, passou por vários estudos visuais, virou UnAD no meio do caminho e por fim se firmou como UnDF, a Universidade do Distrito Federal.',
          approach:
            'As primeiras rodadas testaram livros isométricos e mosaicos geométricos até eu simplificar tudo para uma forma feita para durar: três módulos em chevron apontando para frente em tons de azul institucional, legíveis em qualquer tamanho.',
          outcome:
            'Com a marca fechada, montei o manual e desdobrei a identidade para o dia a dia do campus: pastas, timbrados, envelopes, crachás, cartões de visita e uma linha completa de bonés, polos e moletons bordados.'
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
            'Merging several public finance and administrative agencies into one Secretariat of Economy meant none of the old logos could carry the combined department. It needed a direct mark built for everyday citizen portals as well as formal signage.',
          approach:
            "I stripped the crossed regional arrows down to clean geometry inside a cobalt sphere—keeping the civic reference recognizable while making sure nothing broke at small screen sizes.",
          outcome:
            'Delivered an institutional emblem that stays legible everywhere from 16px browser tabs to press walls and official documents.'
        },
        pt: {
          title: 'GDF — SECRETARIA DE ECONOMIA',
          subtitle: 'Marca Institucional da Secretaria de Economia',
          categoryLabel: 'SISTEMA DE MARCA',
          era: '2019–2022 · SISTEMAS DE MARCA',
          role: 'Diretor de Arte (GDF / SECOM)',
          context:
            'A unificação de vários órgãos fiscais e administrativos na Secretaria de Economia exigia deixar as marcas antigas para trás. Era preciso um símbolo direto que funcionasse tanto em portais digitais de serviço quanto na sinalização institucional.',
          approach:
            'Reduzi as setas cruzadas de Brasília a uma geometria limpa dentro de uma esfera azul-cobalto — preservando a referência cívica sem perder leitura em telas pequenas.',
          outcome:
            'Entreguei um emblema institucional firme em qualquer escala, de favicons de 16px a painéis de imprensa e documentos oficiais.'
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
            'To get local shops and public servants using a new benefits program, it could not look like a stiff government memo. It needed a warmer face and campaign graphics local stores would actually put in their windows.',
          approach:
            'I layered orange and blue shopping bag shapes to form a subtle smile, paired with friendly geometric type and simple social templates the comms team could turn around fast.',
          outcome:
            'Rolled out across partner storefront stickers and social campaigns, giving the program a friendly presence from launch.'
        },
        pt: {
          title: 'GDF — CLUBE DE DESCONTO',
          subtitle: 'Identidade e Comunicação do Clube do Servidor',
          categoryLabel: 'MARCA & CAMPANHA',
          era: '2019–2022 · SISTEMAS DE MARCA',
          role: 'Diretor de Arte (GDF / SECOM)',
          context:
            'Para atrair comércios locais e servidores públicos para um novo programa de descontos, a marca não podia ter cara de comunicado oficial rígido. Precisava de um visual próximo e adesivos que as lojas realmente colocassem na vitrine.',
          approach:
            'Sobrepus silhuetas de sacolas em laranja e tons de azul formando um sorriso discreto, com tipografia geométrica amigável e templates sociais práticos para o dia a dia da equipe.',
          outcome:
            'Foi para a rua em selos de estabelecimentos parceiros e campanhas digitais, garantindo uma cara acolhedora e fácil de reconhecer logo na largada.'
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
            "Fábrica Social is a hands-on vocational training program, and its old branding looked stuck in another decade. The goal was to replace dated clip-art with something proud, clean, and modern for the students who train there.",
          approach:
            'I simplified industrial gears into a clean factory silhouette pairing cobalt blue circles with a warm amber chimney accent—honoring hands-on craftsmanship without heavy visual clutter.',
          outcome:
            'Gave workshop signage, graduation certificates, and institutional materials one unified look.'
        },
        pt: {
          title: 'GDF — FÁBRICA SOCIAL',
          subtitle: 'Redesign da Marca do Centro de Capacitação',
          categoryLabel: 'REBRANDING',
          era: '2019–2022 · SISTEMAS DE MARCA',
          role: 'Diretor de Arte (GDF / SECOM)',
          context:
            'A Fábrica Social é um programa prático de capacitação profissional, mas sua marca antiga parecia parada em outra década. A ideia foi substituir gráficos datados por uma assinatura limpa que desse orgulho aos alunos.',
          approach:
            'Simplifiquei engrenagens industriais em uma silhueta direta de fábrica, combinando azul cobalto com um toque âmbar na chaminé — valorizando o trabalho manual sem poluição visual.',
          outcome:
            'Unificou a sinalização das oficinas, os certificados de conclusão e toda a comunicação da unidade sob uma mesma identidade.'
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
            mobileSrc: 'assets/projects/behance/champion-volvo/01-xc60-ooh-board-mobile.png',
            labelEn: '03 · Novo XC60 — Launch Campaign & Monumental OOH',
            labelPt: '03 · Novo XC60 — Campanha de Lançamento & OOH'
          },
          {
            src: 'assets/projects/behance/volvo-xc60/01-ooh-campaign.png',
            portraitMobile: true,
            labelEn: '04 · Novo XC60 — Full OOH Empena Artwork',
            labelPt: '04 · Novo XC60 — Peça OOH Monumental'
          },
          {
            src: 'assets/projects/behance/champion-volvo/02-selekt-front-spread.png',
            mobileSrc: 'assets/projects/behance/champion-volvo/02-selekt-front-spread-mobile.png',
            labelEn: '05 · Volvo Selekt — Brasília Architectural Flyers',
            labelPt: '05 · Volvo Selekt — Panfletos Brasília Design'
          },
          {
            src: 'assets/projects/behance/champion-volvo/03-selekt-detail-verso.png',
            mobileSrc: 'assets/projects/behance/champion-volvo/03-selekt-detail-verso-mobile.png',
            labelEn: '06 · Volvo Selekt — Print System & Certified Reverse',
            labelPt: '06 · Volvo Selekt — Sistema Impresso & Verso'
          }
        ],
        coverStyle: 'volvo-xc60',
        tools: ['Adobe Illustrator', 'Adobe InDesign', 'Adobe Photoshop'],
        en: {
          title: 'CHAMPION VOLVO',
          subtitle: 'Novo XC60 Launch OOH & Volvo Selekt Print System',
          categoryLabel: 'ART DIRECTION & PRINT',
          era: '2015–2018 · CAMPAIGNS & PRINT',
          role: 'Art Director (G3 Comunicação)',
          context:
            'Working on Volvo at G3 Comunicação meant sticking closely to strict Scandinavian brand rules while still making the work feel at home in Brasília. This case brings together two projects for Champion Volvo: the Novo XC60 launch and the Volvo Selekt certified pre-owned program.',
          approach:
            'For the XC60, the hero piece was a massive vertical wrap at Park Shopping, so the moody night photography and condensed headline had to read cleanly from passing traffic. For Volvo Selekt, the challenge was the opposite: used-car flyers usually look loud and cramped, so I treated them like print editorials, framing the V40 and XC40 against the National Congress and National Museum with generous breathing room and a clean spec sheet on the back.',
          outcome:
            'Both campaigns landed under one calm, unmistakably Volvo visual standard—big urban presence for the launch, and dealership print pieces that actually felt worthy of the cars.'
        },
        pt: {
          title: 'CHAMPION VOLVO',
          subtitle: 'Lançamento Novo XC60 (OOH) & Sistema Impresso Volvo Selekt',
          categoryLabel: 'DIREÇÃO DE ARTE & IMPRESSO',
          era: '2015–2018 · CAMPANHAS & IMPRESSO',
          role: 'Diretor de Arte (G3 Comunicação)',
          context:
            'Trabalhar com a Volvo na G3 Comunicação significava seguir à risca o guia escandinavo global sem perder a conexão com Brasília. Este case reúne dois projetos para a Champion Volvo: o lançamento do Novo XC60 e o programa de seminovos certificados Volvo Selekt.',
          approach:
            'No XC60, a peça principal era uma empena gigante no Park Shopping, então a foto noturna e o título condensado precisavam de leitura imediata no trânsito. Já no Volvo Selekt o desafio era o oposto: panfletos de seminovos costumam ser poluídos, então tratei o material como editorial impresso, colocando o V40 e o XC40 diante do Congresso e do Museu Nacional, com bastante respiro e um verso limpo de especificações.',
          outcome:
            'As duas campanhas mantiveram a mesma calma e sobriedade da marca — impacto urbano real no lançamento e um impresso de concessionária à altura dos carros.'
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
            'Used-car flyers usually end up loud and overcrowded. For Champion Volvo Selekt, we wanted certified pre-owned print pieces that still matched the calm of a Volvo showroom in Brasília.',
          approach:
            'I framed the V40 and XC40 against the National Congress and National Museum, left plenty of white space around the typography, and kept the certified program benefits tidy on the back.',
          outcome:
            'Turned standard dealership handouts into clean editorial pieces without losing clarity on the offer.'
        },
        pt: {
          title: 'CHAMPION VOLVO — BRASÍLIA DESIGN',
          subtitle: 'Sistema Editorial Impresso — Volvo Selekt',
          categoryLabel: 'DIREÇÃO DE ARTE & IMPRESSO',
          era: '2015–2018 · CAMPANHAS & IMPRESSO',
          role: 'Diretor de Arte (G3 Comunicação)',
          context:
            'Panfletos de seminovos costumam ficar barulhentos e cheios demais. No Champion Volvo Selekt, a ideia foi criar um material impresso que mantivesse a tranquilidade e o padrão do showroom em Brasília.',
          approach:
            'Coloquei o V40 e o XC40 diante do Congresso e do Museu Nacional, deixei bastante espaço em branco na composição e organizei os benefícios do programa certificado no verso.',
          outcome:
            'Transformou o impresso tradicional de concessionária em uma peça editorial limpa sem perder a clareza da oferta.'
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
            'Magazine ads and election notices for Brazil’s Architecture and Urbanism Council (CAU/BR) came packed with legal text and guidelines. The challenge was helping architects actually scan and read them in print.',
          approach:
            'I built a repeatable multi-column grid pairing cyan-tinted architectural photography with direct headlines and clean white reading boxes.',
          outcome:
            'Shipped a consistent national print series that stayed legible across long, text-heavy notices.'
        },
        pt: {
          title: 'CAU/BR — INFORMES PUBLICITÁRIOS',
          subtitle: 'Diagramação Editorial & Anúncios em Revista',
          categoryLabel: 'DESIGN EDITORIAL',
          era: '2015–2018 · CAMPANHAS & IMPRESSO',
          role: 'Designer Gráfico Júnior (Agência Comunica)',
          context:
            'Os informes em revista e comunicados eleitorais do CAU/BR chegavam cheios de textos regulatórios extensos. O desafio era fazer com que arquitetos e urbanistas conseguissem ler tudo com conforto no impresso.',
          approach:
            'Criei um grid replicável em múltiplas colunas unindo fotografia arquitetônica sob filtro ciano, chamadas diretas e blocos brancos bem organizados.',
          outcome:
            'Entregou uma série nacional de anúncios coesa e fácil de percorrer mesmo nos comunicados mais densos.'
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
            'Designing apps and websites people can actually figure out without overthinking. I map out the structure, build clean component libraries in Figma, and use AI tools to turn static screens into working prototypes you can test in the browser.',
          deliverables: 'PRODUCT UI/UX · DESIGN SYSTEMS · PROTOTYPING · INTERACTION'
        },
        pt: {
          primary: 'UI/UX',
          secondary: 'DESIGN',
          description:
            'Desenhando aplicativos e sites fáceis de entender de primeira. Estruturo os fluxos, organizo bibliotecas de componentes no Figma e uso ferramentas de IA para tirar as telas do estático e testar protótipos reais no navegador.',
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
            'Creating identities that hold up in the real world, not just on a presentation slide. Simple marks, clear rules, and visual systems built to work everywhere from a tiny browser tab to a street banner or a cotton tote.',
          deliverables: 'BRAND SYSTEMS · LOGOTYPES · GUIDELINES · ICONOGRAPHY'
        },
        pt: {
          primary: 'IDENTIDADE',
          secondary: 'VISUAL',
          description:
            'Criando identidades que funcionam na prática, não só no slide de apresentação. Símbolos diretos, regras claras e sistemas visuais prontos para rodar de um pequeno ícone no navegador até um banner na rua ou um produto físico.',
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
            'Over a decade directing campaigns, automotive launches, print editorials, and outdoor pieces. Knowing how to hold a tight visual standard under real deadlines is what still shapes every digital interface I design today.',
          deliverables: 'CAMPAIGNS · GLOBAL GUIDELINES · EDITORIAL · OOH & PRINT'
        },
        pt: {
          primary: 'DIREÇÃO',
          secondary: 'DE ARTE',
          description:
            'Mais de uma década dirigindo campanhas, lançamentos automotivos, peças editoriais e mídia exterior. Saber manter o rigor visual em prazos reais é o que continua guiando cada interface digital que eu desenho hoje.',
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
          detail: 'Completed certifications in Google UX Design, AI-Powered UI/UX Design (AI CERTs), and Generative AI for UI/UX (IBM), bringing user research and AI-assisted prototyping directly into my daily workflow.'
        },
        pt: {
          role: 'Certificações em UX & Design de Produto com IA',
          org: 'Google · AI CERTs · IBM',
          detail: 'Certificações em Google UX Design, AI-Powered UI/UX Design (AI CERTs) e Generative AI for UI/UX (IBM), trazendo pesquisa com usuários e prototipação com IA para a minha rotina de trabalho.'
        }
      },
      {
        category: 'education',
        period: '2024 — 2026',
        en: {
          role: 'Postgraduate in Innovation & Agility',
          org: 'Gran Faculdade',
          detail: 'Focused on how product teams actually ship—iterative discovery, agile workflows, and working smoothly with engineering and product.'
        },
        pt: {
          role: 'Pós-Graduação em Inovação e Agilidade',
          org: 'Gran Faculdade',
          detail: 'Foco em como times de produto realmente entregam: descoberta iterativa, rituais ágeis e trabalho próximo entre design, produto e engenharia.'
        }
      },
      {
        category: 'education',
        period: '2024 — 2026',
        en: {
          role: 'Postgraduate in Strategic Management',
          org: 'Gran Faculdade',
          detail: 'Studied business strategy and prioritization so design decisions connect to real goals instead of just looking good in isolation.'
        },
        pt: {
          role: 'Pós-Graduação em Gestão Estratégica',
          org: 'Gran Faculdade',
          detail: 'Estudo de estratégia de negócios e priorização para conectar decisões de design a resultados reais, e não só à estética isolada.'
        }
      },
      {
        category: 'experience',
        period: '2019 — PRESENT',
        en: {
          period: '2019 — PRESENT',
          role: 'Art Director',
          org: 'Governo do Distrito Federal — SECOM',
          detail: 'Designing public-sector visual identities and campaign systems used across the city, including Capital Ibero-Americana das Culturas 2022, UnDF, Secretaria de Economia, Clube de Desconto, and Fábrica Social.'
        },
        pt: {
          period: '2019 — ATUAL',
          role: 'Diretor de Arte',
          org: 'Governo do Distrito Federal — SECOM',
          detail: 'Criação de identidades visuais e sistemas de campanha usados em toda a cidade, incluindo Capital Ibero-Americana das Culturas 2022, UnDF, Secretaria de Economia, Clube de Desconto e Fábrica Social.'
        }
      },
      {
        category: 'experience',
        period: '2017 — 2019',
        en: {
          role: 'Art Director',
          org: 'G3 Comunicação',
          detail: 'Directed automotive and retail campaigns under tight global brand guidelines, from the Novo XC60 outdoor launch to the Volvo Selekt print campaign in Brasília.'
        },
        pt: {
          role: 'Diretor de Arte',
          org: 'G3 Comunicação',
          detail: 'Direção de arte para campanhas automotivas e de varejo sob guias globais rigorosos, do lançamento OOH do Novo XC60 à campanha impressa Volvo Selekt em Brasília.'
        }
      },
      {
        category: 'experience',
        period: '2016 — 2017',
        en: {
          role: 'Graphic Designer',
          org: 'Grupo Voetur',
          detail: "Handled day-to-day visual communication, presentations, and print pieces across the group's logistics and corporate travel brands."
        },
        pt: {
          role: 'Designer Gráfico',
          org: 'Grupo Voetur',
          detail: 'Comunicação visual do dia a dia, apresentações e peças gráficas para as marcas de logística e viagens corporativas do grupo.'
        }
      },
      {
        category: 'experience',
        period: '2014 — 2016',
        en: {
          role: 'Junior Graphic Designer',
          org: 'Agência Comunica',
          detail: 'Built multi-column magazine layouts, print production files, and national institutional ad series for clients like CAU/BR.'
        },
        pt: {
          role: 'Designer Gráfico Júnior',
          org: 'Agência Comunica',
          detail: 'Diagramação de revistas em múltiplas colunas, fechamento de arquivos gráficos e séries nacionais de anúncios institucionais para clientes como o CAU/BR.'
        }
      },
      {
        category: 'education',
        period: '2010 — 2013',
        en: {
          role: 'B.A. in Advertising & Propaganda',
          org: 'UniCEUB (Centro Universitário de Brasília)',
          detail: 'Where I built my foundation in visual communication, typography, and art direction, alongside early design internships at Cáritas Brasileira, Escola Superior da DPU, and Hangar 20.'
        },
        pt: {
          role: 'Bacharelado em Publicidade e Propaganda',
          org: 'UniCEUB (Centro Universitário de Brasília)',
          detail: 'Onde construí minha base em comunicação visual, tipografia e direção de arte, somada aos primeiros estágios na Cáritas Brasileira, Escola Superior da DPU e Hangar 20.'
        }
      }
    ]
  };

  global.PORTFOLIO_DATA = PORTFOLIO_DATA;
})(window);
