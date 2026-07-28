import { useEffect, useMemo, useState } from 'react'

const contact = {
  email: 'kmanuellevieiracorreia@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kelry-manuelle-vieira-correia-379574386',
  github: 'https://github.com/manuvieco',
}

const landingPagesBase = `${import.meta.env.BASE_URL}landing-pages`

const technologies = [
  {
    title: 'Front-end',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'React Native', 'Design responsivo'],
  },
  {
    title: 'Back-end',
    items: ['Node.js', 'Express', 'Python', 'C#', 'ASP.NET Core', 'APIs REST'],
  },
  {
    title: 'Dados',
    items: ['SQL', 'PostgreSQL', 'Firebase', 'Firestore', 'CRUD', 'Modelagem de dados'],
  },
  {
    title: 'Ferramentas',
    items: ['Git', 'GitHub', 'VS Code', 'Vite', 'Expo', 'Neon'],
  },
]

const projects = [
  {
    title: 'Manvielle Elegance',
    type: 'Aplicação Full Stack',
    description:
      'Catálogo institucional e administrativo com autenticação, dashboard, busca, filtros e CRUD completo de produtos e serviços.',
    highlights: ['Arquitetura MVC', 'Autenticação administrativa', 'Banco PostgreSQL', 'Interface responsiva'],
    stack: ['Node.js', 'Express', 'EJS', 'PostgreSQL', 'CSS'],
    live: 'https://manvielle-eleganc.vercel.app/',
    repo: 'https://github.com/manuvieco/manvielle-eleganc',
    accent: 'ME',
    featured: true,
  },
  {
    title: 'Studio Aurora',
    type: 'Landing Page — Beleza',
    description:
      'Landing page elegante para um salão de beleza, criada para apresentar serviços, diferenciais, depoimentos e facilitar agendamentos pelo WhatsApp.',
    highlights: ['Design elegante e responsivo', 'Seção de serviços', 'Depoimentos e perguntas frequentes', 'Contato pelo WhatsApp'],
    stack: ['HTML', 'CSS', 'JavaScript'],
    live: `${landingPagesBase}/studio-aurora/index.html`,
    accent: 'SA',
  },
  {
    title: 'Brasa Café',
    type: 'Landing Page — Gastronomia',
    description:
      'Landing page com identidade editorial para uma cafeteria, apresentando cardápio, história da marca, galeria e opções de reserva.',
    highlights: ['Cardápio organizado', 'História da marca', 'Galeria visual', 'Layout adaptado para celular'],
    stack: ['HTML', 'CSS', 'JavaScript'],
    live: `${landingPagesBase}/brasa-cafe/index.html`,
    accent: 'BC',
  },
  {
    title: 'Nexus Contábil',
    type: 'Landing Page — Serviços',
    description:
      'Landing page corporativa para um escritório contábil, com serviços, planos, diferenciais, etapas de atendimento e formulário de contato.',
    highlights: ['Visual corporativo', 'Apresentação de planos', 'Processo de atendimento', 'Formulário e chamada para ação'],
    stack: ['HTML', 'CSS', 'JavaScript'],
    live: `${landingPagesBase}/nexus-contabil/index.html`,
    accent: 'NC',
  },
  {
    title: 'Pokédex Mobile',
    type: 'Aplicativo React Native',
    description:
      'Aplicativo mobile criado para praticar componentes, estados, navegação e construção de uma interface temática de Pokédex.',
    highlights: ['Interface mobile', 'Componentes reutilizáveis', 'Estados e navegação', 'Experiência visual temática'],
    stack: ['React Native', 'JavaScript', 'Expo'],
    live: 'https://launch.expo.dev/?github=https://github.com/manuvieco/oat2pokedex',
    repo: 'https://github.com/manuvieco/oat2pokedex',
    accent: 'PK',
  },
]

function Icon({ name, size = 20 }) {
  const paths = {
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" /></>,
    moon: <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    github: <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.4 4 5 5 0 0 0 19.3.5S18.2.1 15 2a13.4 13.4 0 0 0-7 0C4.8.1 3.7.5 3.7.5A5 5 0 0 0 3.6 4a5.4 5.4 0 0 0-1.4 3.7c0 5.4 3.5 6.6 6.8 7A4.8 4.8 0 0 0 8 18v4M8 19c-3 .9-3-1.5-4-2" />,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" /><path d="M2 9h4v12H2z" /><path d="M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    location: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    code: <><path d="m8 9-4 3 4 3" /><path d="m16 9 4 3-4 3" /><path d="m14 5-4 14" /></>,
    external: <><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" /></>,
    graduation: <><path d="m2 10 10-5 10 5-10 5Z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></>,
  }

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('kelry-theme') || 'dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('kelry-theme', theme)
  }, [theme])

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth > 820) setMenuOpen(false)
    }
    window.addEventListener('resize', closeOnResize)
    return () => window.removeEventListener('resize', closeOnResize)
  }, [])

  const year = useMemo(() => new Date().getFullYear(), [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="header">
        <a className="brand" href="#inicio" onClick={closeMenu} aria-label="Ir para o início">
          <span className="brand-mark">KM</span>
          <span className="brand-text">
            <strong>Kelry Manuelle</strong>
            <small>Full Stack Júnior</small>
          </span>
        </a>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Navegação principal">
          <a href="#sobre" onClick={closeMenu}>Sobre</a>
          <a href="#tecnologias" onClick={closeMenu}>Tecnologias</a>
          <a href="#projetos" onClick={closeMenu}>Projetos</a>
          <a href="#experiencia" onClick={closeMenu}>Experiência</a>
          <a href="#contato" onClick={closeMenu}>Contato</a>
        </nav>

        <div className="header-actions">
          <button
            className="icon-button"
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <button
            className="icon-button menu-button"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy reveal">
            <div className="availability">
              <span className="status-dot" />
              Disponível para estágio e vagas júnior
            </div>
            <p className="hero-kicker">Olá, meu nome é</p>
            <h1>Kelry Manuelle.</h1>
            <h2>Desenvolvo soluções web completas.</h2>
            <p className="hero-description">
              Estudante de Análise e Desenvolvimento de Sistemas, com foco em aplicações modernas,
              responsivas e bem estruturadas no front-end e no back-end.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projetos">
                Conhecer projetos <Icon name="arrow" size={18} />
              </a>
              <a className="button button-secondary" href={`mailto:${contact.email}`}>
                Falar comigo
              </a>
            </div>

            <div className="hero-links" aria-label="Redes profissionais">
              <a href={contact.github} target="_blank" rel="noreferrer">
                <Icon name="github" /> GitHub
              </a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer">
                <Icon name="linkedin" /> LinkedIn
              </a>
            </div>
          </div>

          <div className="hero-visual reveal">
            <div className="profile-card">
              <div className="profile-glow" />
              <div className="profile-avatar" aria-label="Iniciais KM">KM</div>
              <div className="profile-code" aria-hidden="true">
                <span>const developer = {'{'}</span>
                <span>&nbsp;&nbsp;name: 'Kelry',</span>
                <span>&nbsp;&nbsp;role: 'Full Stack Júnior',</span>
                <span>&nbsp;&nbsp;learning: true</span>
                <span>{'}'}</span>
              </div>
              <div className="profile-footer">
                <span><Icon name="location" size={17} /> Cidade Ocidental – GO</span>
                <strong>Transformando aprendizado em projetos reais.</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="stats" aria-label="Resumo profissional">
          <div><strong>5+</strong><span>Projetos em destaque</span></div>
          <div><strong>15+</strong><span>Tecnologias e ferramentas</span></div>
          <div><strong>2027</strong><span>Conclusão da graduação</span></div>
          <div><strong>Full Stack</strong><span>Objetivo profissional</span></div>
        </section>

        <section className="section" id="sobre">
          <SectionTitle
            eyebrow="Sobre mim"
            title="Tecnologia, organização e vontade de evoluir"
            description="Minha trajetória combina estudos em desenvolvimento de software com experiência profissional em gestão, atendimento e processos administrativos."
          />

          <div className="about-grid">
            <div className="about-copy card">
              <p>
                Sou estudante de <strong>Análise e Desenvolvimento de Sistemas</strong> no Centro
                Universitário do Centro-Oeste – UNIDESC, com conclusão prevista para março de 2027.
              </p>
              <p>
                Tenho desenvolvido projetos com JavaScript, React Native, Node.js, Express, Python,
                C#, SQL, PostgreSQL e Firebase. Busco escrever código organizado, criar interfaces
                responsivas e compreender todo o fluxo de uma aplicação.
              </p>
              <p>
                Atualmente trabalho como <strong>Gerente de Cobrança na Prefeitura de Cidade
                Ocidental</strong>, onde exercito comunicação, responsabilidade, organização,
                acompanhamento de demandas e resolução de problemas.
              </p>
            </div>

            <div className="principles-grid">
              <article className="mini-card">
                <span className="mini-icon"><Icon name="code" /></span>
                <h3>Aprendizado prático</h3>
                <p>Transformo conteúdos estudados em aplicações funcionais.</p>
              </article>
              <article className="mini-card">
                <span className="mini-icon"><Icon name="check" /></span>
                <h3>Organização</h3>
                <p>Valorizo estrutura, clareza, documentação e cumprimento de prazos.</p>
              </article>
              <article className="mini-card">
                <span className="mini-icon"><Icon name="briefcase" /></span>
                <h3>Visão profissional</h3>
                <p>Levo para a tecnologia minha experiência com processos e atendimento.</p>
              </article>
              <article className="mini-card">
                <span className="mini-icon"><Icon name="graduation" /></span>
                <h3>Evolução contínua</h3>
                <p>Busco feedback, novos desafios e aprofundamento técnico constante.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="tecnologias">
          <SectionTitle
            eyebrow="Conhecimentos"
            title="Tecnologias e ferramentas"
            description="Competências que venho aplicando em estudos, exercícios e projetos práticos."
          />

          <div className="tech-grid">
            {technologies.map((group) => (
              <article className="tech-card" key={group.title}>
                <h3>{group.title}</h3>
                <div className="tech-list">
                  {group.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="projetos">
          <SectionTitle
            eyebrow="Portfólio"
            title="Projetos em destaque"
            description="Projetos selecionados para demonstrar desenvolvimento full stack, aplicativos e landing pages responsivas para diferentes segmentos."
          />

          <div className="projects-grid">
            {projects.map((project) => (
              <article className={project.featured ? 'project-card project-featured' : 'project-card'} key={project.title}>
                <div className="project-preview">
                  <div className="browser-bar"><span /><span /><span /></div>
                  <div className="preview-content">
                    <span className="project-initials">{project.accent}</span>
                    <div>
                      <small>{project.type}</small>
                      <strong>{project.title}</strong>
                    </div>
                  </div>
                </div>

                <div className="project-body">
                  <div className="project-title-row">
                    <div>
                      <span className="project-type">{project.type}</span>
                      <h3>{project.title}</h3>
                    </div>
                    {project.featured && <span className="featured-label">Destaque</span>}
                  </div>

                  <p>{project.description}</p>

                  <ul className="project-highlights">
                    {project.highlights.map((item) => (
                      <li key={item}><Icon name="check" size={16} /> {item}</li>
                    ))}
                  </ul>

                  <div className="stack-list">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>

                  <div className="project-actions">
                    {project.live && (
                      <a className="project-link" href={project.live} target="_blank" rel="noreferrer">
                        <Icon name="external" size={18} /> Visualizar projeto
                      </a>
                    )}
                    {project.repo && (
                      <a className="project-link project-link-secondary" href={project.repo} target="_blank" rel="noreferrer">
                        <Icon name="github" size={18} /> Ver código
                      </a>
                    )}
                  </div>
                  {project.note && <small className="project-note">{project.note}</small>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-alt" id="experiencia">
          <SectionTitle
            eyebrow="Trajetória"
            title="Experiência e formação"
            description="Experiências que fortalecem minhas competências técnicas e profissionais."
          />

          <div className="timeline">
            <article className="timeline-item">
              <span className="timeline-icon"><Icon name="briefcase" /></span>
              <div className="timeline-content">
                <div className="timeline-header">
                  <div>
                    <span>Experiência profissional</span>
                    <h3>Gerente de Cobrança</h3>
                    <strong>Prefeitura Municipal de Cidade Ocidental</strong>
                  </div>
                  <small>Atual</small>
                </div>
                <p>
                  Atuação com organização e acompanhamento de demandas, atendimento ao público,
                  controle de processos, cumprimento de prazos e comunicação com diferentes setores.
                </p>
                <div className="timeline-tags">
                  <span>Organização</span><span>Comunicação</span><span>Gestão</span><span>Resolução de problemas</span>
                </div>
              </div>
            </article>

            <article className="timeline-item">
              <span className="timeline-icon"><Icon name="graduation" /></span>
              <div className="timeline-content">
                <div className="timeline-header">
                  <div>
                    <span>Formação acadêmica</span>
                    <h3>Análise e Desenvolvimento de Sistemas</h3>
                    <strong>Centro Universitário do Centro-Oeste – UNIDESC</strong>
                  </div>
                  <small>Conclusão: mar/2027</small>
                </div>
                <p>
                  Formação voltada a programação, engenharia de software, banco de dados,
                  desenvolvimento web, aplicativos e fundamentos de sistemas.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="section contact-section" id="contato">
          <div className="contact-card">
            <div>
              <span className="eyebrow">Vamos conversar?</span>
              <h2>Busco minha primeira oportunidade em desenvolvimento.</h2>
              <p>
                Estou disponível para estágio e vagas de Desenvolvedora Full Stack Júnior,
                em modelos presencial, híbrido ou remoto.
              </p>
            </div>

            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${contact.email}`}>
                <Icon name="mail" size={18} /> Enviar e-mail
              </a>
              <a className="button button-secondary" href={contact.linkedin} target="_blank" rel="noreferrer">
                <Icon name="linkedin" size={18} /> LinkedIn
              </a>
              <a className="button button-secondary" href={contact.github} target="_blank" rel="noreferrer">
                <Icon name="github" size={18} /> GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Desenvolvido por Kelry Manuelle Vieira Correia.</p>
        <p>© {year} — Cidade Ocidental, Goiás.</p>
      </footer>
    </div>
  )
}

export default App
