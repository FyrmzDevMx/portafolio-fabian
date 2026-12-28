import {useRef, useState, type FormEvent} from 'react';

const EMAIL = 'fabianyaelramirez@gmail.com';
const GITHUB_URL = 'https://github.com/FyrmzDevMx';

type SkillItem = {
  name: string;
  icon: string;
  href?: string;
  note?: string;
};

type SkillGroup = {
  id: string;
  title: string;
  items: SkillItem[];
  wide?: boolean;
};

const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'linux',
    title: 'Sistemas y entorno',
    items: [
      {
        name: 'Zorin OS',
        icon: 'zorin.svg',
        href: 'https://zorin.com/os/',
        note: 'colaborador',
      },
      {name: 'Linux basado en Debian', icon: 'debian.svg'},
      {name: 'Linux basado en Arch', icon: 'archlinux.svg'},
      {name: 'KDE Plasma & Hyprland', icon: 'kde.svg'},
      {name: 'Mantenimiento de hardware', icon: 'hardware.svg'},
    ],
  },
  {
    id: 'dev',
    title: 'Desarrollo web, apps y datos',
    wide: true,
    items: [
      {name: 'JavaScript', icon: 'javascript.svg'},
      {name: 'React.js', icon: 'react.svg'},
      {name: 'Node.js', icon: 'nodejs.svg'},
      {name: 'PWA', icon: 'pwa.svg'},
      {name: 'HTML', icon: 'html5.svg'},
      {name: 'CSS', icon: 'css3.svg'},
      {name: 'Python', icon: 'python.svg'},
      {name: 'Rust', icon: 'rust.svg'},
      {name: 'Kotlin', icon: 'kotlin.svg'},
      {name: 'Java', icon: 'java.svg'},
      {name: 'C#', icon: 'csharp.svg'},
      {name: 'Shell / Bash', icon: 'bash.svg'},
      {name: 'Electron', icon: 'electron.svg'},
      {name: 'SQL', icon: 'sql.svg'},
      {name: 'MySQL', icon: 'mysql.svg'},
      {name: 'MongoDB', icon: 'mongodb.svg'},
      {name: 'Integración de API', icon: 'api.svg'},
      {name: 'Git y GitHub', icon: 'git.svg'},
      {name: 'ADB', icon: 'android.svg'},
      {name: 'Android Studio', icon: 'androidstudio.svg'},
      {name: 'Visual Studio', icon: 'visualstudio.svg'},
      {name: 'Microsoft Office', icon: 'microsoft.svg'},
    ],
  },
  {
    id: 'ai',
    title: 'IA y automatización',
    items: [
      {name: 'OpenClaw', icon: 'openclaw.svg'},
      {name: 'Hermes', icon: 'hermes-agent.png'},
      {name: 'Ollama', icon: 'ollama.svg'},
      {name: 'DeepSeek', icon: 'deepseek.svg'},
      {name: 'Claude', icon: 'claude.svg'},
      {name: 'Codex', icon: 'codex.svg'},
    ],
  },
];

const WEB_SAMPLES = [
  {
    title: 'Bodega de vinos',
    kind: 'Catálogo de productos',
    href: 'ejemplos/bodega/',
    image: 'portfolio-assets/demo-bodega.png',
    alt: 'Ejemplo conceptual de sitio web para una bodega de vinos',
  },
  {
    title: 'Clínica veterinaria',
    kind: 'Servicios y contacto',
    href: 'ejemplos/veterinaria/',
    image: 'portfolio-assets/demo-veterinaria.png',
    alt: 'Ejemplo conceptual de sitio web para una clínica veterinaria',
  },
  {
    title: 'Hotel',
    kind: 'Habitaciones y espacios',
    href: 'ejemplos/hotel/',
    image: 'portfolio-assets/demo-hotel.png',
    alt: 'Ejemplo conceptual de sitio web para un hotel',
  },
];

const WEB_TIERS = [
  {
    id: 'basica',
    name: 'Básica',
    price: '$1,499 MXN',
    summary:
      'Página informativa adaptable, secciones de servicios, ubicación y contacto directo / WhatsApp.',
  },
  {
    id: 'catalogo',
    name: 'Negocio / Catálogo',
    price: '$2,999 MXN',
    summary:
      'Todo lo anterior más catálogo organizado por categorías y formulario de consulta.',
  },
  {
    id: 'tienda',
    name: 'Tienda en línea',
    price: '$5,499 MXN',
    summary:
      'Catálogo con carrito e integración de cobro con proveedor de pagos.',
  },
];

const PLAN_OPTIONS = [
  'Básica',
  'Negocio / Catálogo',
  'Tienda en línea',
  'Aún no lo sé / recomiéndame',
];

type FormErrors = {
  projectName?: string;
  email?: string;
  details?: string;
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');

  // Quote form state (secondary section)
  const [selectedPlan, setSelectedPlan] = useState('Aún no lo sé / recomiéndame');
  const [projectName, setProjectName] = useState('');
  const [replyEmail, setReplyEmail] = useState('');
  const [projectDetails, setProjectDetails] = useState('');
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FormErrors>({});

  const quoteDetailsRef = useRef<HTMLDetailsElement>(null);
  const projectInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const detailsInputRef = useRef<HTMLTextAreaElement>(null);

  function validateField(field: keyof FormErrors, value: string): string | undefined {
    const trimmed = value.trim();
    if (field === 'projectName' && !trimmed) {
      return 'Escribe el nombre de tu negocio o proyecto.';
    }
    if (field === 'email' && trimmed && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Escribe un correo válido, por ejemplo nombre@dominio.com.';
    }
    if (field === 'details' && !trimmed) {
      return 'Cuéntame brevemente qué necesitas en tu sitio.';
    }
    return undefined;
  }

  function handleBlur(field: keyof FormErrors, value: string) {
    setTouched(prev => ({...prev, [field]: true}));
    const message = validateField(field, value);
    setErrors(prev => ({...prev, [field]: message}));
  }

  function handleFieldChange(field: keyof FormErrors, value: string, setter: (v: string) => void) {
    setter(value);
    if (errors[field]) {
      const message = validateField(field, value);
      if (!message) {
        setErrors(prev => ({...prev, [field]: undefined}));
      }
    }
  }

  function openQuoteForTier(tierName: string) {
    setSelectedPlan(tierName);
    if (quoteDetailsRef.current) {
      quoteDetailsRef.current.open = true;
      quoteDetailsRef.current.scrollIntoView({behavior: 'smooth', block: 'start'});
      window.setTimeout(() => {
        projectInputRef.current?.focus({preventScroll: true});
      }, 220);
    }
  }

  function handleQuoteSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FormErrors = {
      projectName: validateField('projectName', projectName),
      email: validateField('email', replyEmail),
      details: validateField('details', projectDetails),
    };
    setTouched({projectName: true, email: true, details: true});
    setErrors(nextErrors);

    if (nextErrors.projectName) {
      projectInputRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailInputRef.current?.focus();
      return;
    }
    if (nextErrors.details) {
      detailsInputRef.current?.focus();
      return;
    }

    const lines = [
      `Hola Fabián, quiero cotizar un sitio web para: ${projectName.trim()}.`,
      `Alcance aproximado: ${selectedPlan}.`,
      replyEmail.trim() ? `Correo de respuesta: ${replyEmail.trim()}.` : '',
      '',
      'Detalles del proyecto:',
      projectDetails.trim(),
    ].filter(Boolean);

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      `Cotización de sitio web — ${projectName.trim()}`,
    )}&body=${encodeURIComponent(lines.join('\n'))}`;
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyStatus('Correo copiado');
    } catch {
      setCopyStatus(`Copia manualmente: ${EMAIL}`);
    }
    window.setTimeout(() => setCopyStatus(''), 3000);
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#inicio" onClick={closeMenu}>
            <span className="brand-name">Fabián Ramírez</span>
            <span className="brand-domain">fyramirez.dev</span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            onClick={() => setMenuOpen(open => !open)}
          >
            {menuOpen ? 'Cerrar' : 'Menú'}
          </button>

          <nav
            id="site-nav"
            className={`site-nav${menuOpen ? ' is-open' : ''}`}
            aria-label="Navegación principal"
          >
            <a href="#proyectos" onClick={closeMenu}>
              Proyectos
            </a>
            <a href="#skills" onClick={closeMenu}>
              Stack y Linux
            </a>
            <a href="#sobre-mi" onClick={closeMenu}>
              Sobre mí
            </a>
            <a href="#encargos" onClick={closeMenu}>
              Encargos web
            </a>
            <a href="#contacto" onClick={closeMenu}>
              Contacto
            </a>
            <a
              className="nav-external"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              GitHub ↗
            </a>
          </nav>
        </div>
      </header>

      <main id="contenido">
        <section className="hero container" id="inicio">
          <div className="hero-copy">
            <p className="hero-meta">Morelos, MX · @FyrmzDevMx · Software &amp; Linux</p>
            <h1>
              Fabián Ramírez
              <span className="hero-role">Desarrollador de software independiente.</span>
            </h1>
            <p className="hero-lead">
              Construyo herramientas para Linux, aplicaciones web y PWAs, e integraciones de
              automatización. Estudiante de Ingeniería en Ciencia de Datos y colaborador con el
              equipo de Zorin OS para impulsar Linux en México.
            </p>
            <ul className="specialty-list" aria-label="Especialidades principales">
              <li>Ecosistema Linux</li>
              <li>WebApps &amp; PWA</li>
              <li>Rust / Python / JS</li>
              <li>Automatización &amp; APIs</li>
            </ul>
            <div className="hero-actions">
              <a className="btn-primary" href="#proyectos">
                Ver proyectos ↓
              </a>
              <a
                className="btn-secondary"
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
              <a className="quiet-link" href="#encargos">
                ¿Buscas un sitio web? →
              </a>
            </div>
          </div>

          <aside className="dev-card" aria-label="Resumen técnico del desarrollador">
            <figure className="dev-portrait">
              <img
                src="portfolio-assets/bocchi2.webp"
                alt="Ilustración de perfil de Fabián Ramírez con referencias a Linux"
                width={512}
                height={512}
                decoding="async"
                fetchPriority="high"
              />
            </figure>
            <dl className="dev-spec">
              <div>
                <dt>entorno</dt>
                <dd>Zorin OS · Arch · Debian (KDE / Hyprland)</dd>
              </div>
              <div>
                <dt>stack base</dt>
                <dd>TypeScript, React, Python, Rust, Kotlin</dd>
              </div>
              <div>
                <dt>foco actual</dt>
                <dd>Integración Linux–Android, PWAs y agentes</dd>
              </div>
              <div>
                <dt>contacto</dt>
                <dd>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </dd>
              </div>
            </dl>
          </aside>
        </section>

        <section className="section container" id="proyectos">
          <div className="section-head">
            <h2>Proyectos seleccionados</h2>
            <p>Software propio, utilidades para Linux y herramientas publicadas en GitHub.</p>
          </div>

          <article className="featured-project">
            <a
              className="project-media"
              href="https://github.com/FyrmzDevMx/spenblet"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir repositorio de Spenblet en GitHub"
            >
              <img
                src="app3.jpg"
                alt="Spenblet ejecutándose en escritorio Linux"
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
              />
            </a>
            <div className="project-body">
              <p className="project-category">Linux · Sistemas e integración de hardware</p>
              <h3>Spenblet</h3>
              <p className="project-description">
                Puente open-source que convierte un teléfono Samsung con S Pen en una tableta
                gráfica cableada para Linux. Combina una app Android en Kotlin con un daemon en
                Rust que transmite presión e inclinación por USB/ADB hacia un dispositivo virtual
                del kernel para dibujar en Krita y entornos de escritorio.
              </p>
              <p className="pipeline" aria-label="Flujo técnico de Spenblet">
                <code>Samsung S Pen ──▶ App Kotlin (USB/ADB) ──▶ Daemon Rust ──▶ /dev/uinput</code>
              </p>
              <ul className="tag-list" aria-label="Tecnologías usadas en Spenblet">
                <li>Rust</li>
                <li>Kotlin</li>
                <li>Shell</li>
                <li>ADB</li>
                <li>Linux uinput</li>
              </ul>
              <a
                className="inline-link"
                href="https://github.com/FyrmzDevMx/spenblet"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver repositorio en GitHub ↗
              </a>
            </div>
          </article>

          <div className="secondary-projects">
            <article className="project-row">
              <p className="project-category">Rendimiento y configuración</p>
              <h3>MeritoCraftFps-</h3>
              <p>
                Versión optimizada de MeritoCraft enfocada en estabilidad, reducción de carga y
                mejoras de FPS.
              </p>
              <a
                className="inline-link"
                href="https://github.com/FyrmzDevMx/MeritoCraftFps-"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver repositorio en GitHub ↗
              </a>
            </article>

            <article className="project-row">
              <p className="project-category">Web · React · TypeScript · GitHub Actions</p>
              <h3>fyramirez.dev</h3>
              <p>
                Código fuente de este sitio personal, sus demos estáticas y su pipeline de
                despliegue continuo.
              </p>
              <a
                className="inline-link"
                href="https://github.com/FyrmzDevMx/portafolio-fabian"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver código fuente ↗
              </a>
            </article>
          </div>

          <p className="section-footer-link">
            <a
              className="inline-link"
              href={`${GITHUB_URL}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Explorar todos los repositorios en GitHub (@FyrmzDevMx) ↗
            </a>
          </p>
        </section>

        <section className="section section-tinted" id="skills">
          <div className="container">
            <div className="section-head">
              <h2>Stack, entorno Linux y forma de trabajo</h2>
              <p>Herramientas que uso a diario y cómo las aplico en proyectos reales.</p>
            </div>

            <div className="notes-grid">
              <article className="note-item">
                <h3>Entornos Linux en el día a día</h3>
                <p>
                  Diseñar y mantener flujos de trabajo optimizados en Linux es la base de mi
                  trabajo diario: desde distribuciones accesibles como Zorin OS —con cuyo equipo
                  colaboro actualmente— hasta entornos personalizados sobre Arch y Debian con KDE
                  Plasma o Hyprland.
                </p>
              </article>

              <article className="note-item">
                <h3>WebApps, PWAs y software multiplataforma</h3>
                <p>
                  Desarrollo aplicaciones web modernas, PWAs instalables y herramientas
                  multiplataforma combinando React, Node.js, Electron, Python, Java, Kotlin y Rust
                  según lo que el problema pida: desde una interfaz rápida hasta un binario nativo
                  para Linux.
                </p>
              </article>

              <article className="note-item">
                <h3>IA aplicada como herramienta de ingeniería</h3>
                <p>
                  Integro modelos y frameworks como OpenClaw, Hermes, Ollama, DeepSeek y Claude
                  con APIs propias, scripts y bots funcionales (como Telegram) para automatizar
                  tareas reales, manteniendo la arquitectura limpia y el control del código.
                </p>
              </article>
            </div>

            <div className="skills-columns">
              {SKILL_GROUPS.map(group => (
                <div
                  key={group.id}
                  className={`skill-group${group.wide ? ' skill-group-wide' : ''}`}
                >
                  <h3>{group.title}</h3>
                  <ul className="skill-list">
                    {group.items.map(item => (
                      <li key={item.name}>
                        <img
                          className="skill-icon"
                          src={`portfolio-assets/logos/${item.icon}`}
                          alt=""
                          width={18}
                          height={18}
                          loading="lazy"
                          decoding="async"
                        />
                        {item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="skill-link"
                          >
                            {item.name} ↗
                          </a>
                        ) : (
                          <span>{item.name}</span>
                        )}
                        {item.note && <span className="skill-badge">{item.note}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section container" id="sobre-mi">
          <div className="about-layout">
            <figure className="about-photo">
              <img
                src="profile.jpg"
                alt="Retrato ilustrado de Fabián Ramírez"
                width={420}
                height={420}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div className="about-copy">
              <h2>Sobre mí</h2>
              <p>
                Soy desarrollador de software independiente y estudiante de Ingeniería en Ciencia
                de Datos en la Universidad del Valle de México. Me enfoco en construir sistemas
                autónomos, herramientas útiles y aplicaciones web bien estructuradas, con especial
                interés en Linux, desarrollo frontend/backend y aplicaciones web progresivas
                (PWA). Colaboro con el equipo de Zorin para acercar Linux a más personas en México.
              </p>
              <p>
                Uso la inteligencia artificial como una extensión práctica de ingeniería, no como
                sustituto del criterio técnico. Me importan el código legible, la automatización
                confiable y el software ligero que respeta a quien lo usa.
              </p>
            </div>
          </div>
        </section>

        <section className="section section-tinted" id="encargos">
          <div className="container">
            <span id="servicios" className="anchor-alias" aria-hidden="true" />
            <span id="cotizar" className="anchor-alias" aria-hidden="true" />

            <div className="section-head">
              <h2>Sitios web por encargo</h2>
              <p>
                Además de proyectos de software, diseño y desarrollo sitios web rápidos y claros
                para negocios, estudios o proyectos que necesitan presencia propia en internet.
              </p>
            </div>

            <div className="demos-grid" aria-label="Ejemplos conceptuales interactivos">
              {WEB_SAMPLES.map(sample => (
                <a
                  key={sample.href}
                  className="demo-card"
                  href={sample.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="demo-frame">
                    <img
                      src={sample.image}
                      alt={sample.alt}
                      width={640}
                      height={420}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="demo-meta">
                    <div>
                      <h3>{sample.title}</h3>
                      <p>{sample.kind}</p>
                    </div>
                    <span className="demo-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                </a>
              ))}
            </div>
            <p className="demos-note">
              Los tres ejemplos anteriores son muestras conceptuales interactivas, no sitios de
              clientes.
            </p>

            <div className="tiers-list" role="region" aria-label="Alcances de referencia">
              {WEB_TIERS.map(tier => (
                <article key={tier.id} className="tier-row">
                  <div className="tier-main">
                    <h3>{tier.name}</h3>
                    <p>{tier.summary}</p>
                  </div>
                  <p className="tier-price">desde {tier.price}</p>
                  <button
                    type="button"
                    className="btn-secondary tier-cta"
                    onClick={() => openQuoteForTier(tier.name)}
                  >
                    Cotizar este alcance
                  </button>
                </article>
              ))}
            </div>

            <div className="tiers-meta">
              <p>
                Dominio y hospedaje opcionales desde <span className="tabular">$999 MXN/año</span>{' '}
                · Mantenimiento desde <span className="tabular">$199 MXN/mes</span>.
              </p>
              <a className="inline-link" href="guia-servicios-web.pdf" download>
                Descargar guía de servicios en PDF ↓
              </a>
            </div>

            <div className="disclosure-stack">
              <details className="disclosure-panel" ref={quoteDetailsRef}>
                <summary>Solicitar cotización para un sitio web</summary>
                <div className="disclosure-body">
                  <form className="quote-form" onSubmit={handleQuoteSubmit} noValidate>
                    <fieldset className="radio-group">
                      <legend>Alcance aproximado</legend>
                      <div className="radio-options">
                        {PLAN_OPTIONS.map(option => (
                          <label key={option} className="radio-label">
                            <input
                              type="radio"
                              name="plan"
                              value={option}
                              checked={selectedPlan === option}
                              onChange={() => setSelectedPlan(option)}
                            />
                            <span>{option}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <div className="form-field">
                      <label htmlFor="quote-project">
                        Negocio o proyecto <span aria-hidden="true">*</span>
                      </label>
                      <input
                        ref={projectInputRef}
                        id="quote-project"
                        name="projectName"
                        type="text"
                        required
                        autoComplete="organization"
                        placeholder="Ej. Taller Norte"
                        value={projectName}
                        aria-invalid={touched.projectName && Boolean(errors.projectName)}
                        aria-describedby={errors.projectName ? 'err-project' : undefined}
                        onBlur={e => handleBlur('projectName', e.target.value)}
                        onChange={e =>
                          handleFieldChange('projectName', e.target.value, setProjectName)
                        }
                      />
                      {errors.projectName && (
                        <p id="err-project" className="field-error" role="alert">
                          {errors.projectName}
                        </p>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="quote-email">Correo de respuesta (opcional)</label>
                      <input
                        ref={emailInputRef}
                        id="quote-email"
                        name="replyEmail"
                        type="email"
                        autoComplete="email"
                        autoCapitalize="none"
                        autoCorrect="off"
                        spellCheck={false}
                        placeholder="nombre@dominio.com"
                        value={replyEmail}
                        aria-invalid={touched.email && Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        onBlur={e => handleBlur('email', e.target.value)}
                        onChange={e => handleFieldChange('email', e.target.value, setReplyEmail)}
                      />
                      {errors.email && (
                        <p id="err-email" className="field-error" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="quote-details">
                        ¿Qué necesitas que haga tu sitio? <span aria-hidden="true">*</span>
                      </label>
                      <textarea
                        ref={detailsInputRef}
                        id="quote-details"
                        name="projectDetails"
                        rows={3}
                        required
                        placeholder="Ej. Mostrar servicios, recibir mensajes por WhatsApp o un catálogo sencillo."
                        value={projectDetails}
                        aria-invalid={touched.details && Boolean(errors.details)}
                        aria-describedby={errors.details ? 'err-details' : undefined}
                        onBlur={e => handleBlur('details', e.target.value)}
                        onChange={e =>
                          handleFieldChange('details', e.target.value, setProjectDetails)
                        }
                      />
                      {errors.details && (
                        <p id="err-details" className="field-error" role="alert">
                          {errors.details}
                        </p>
                      )}
                    </div>

                    <div className="form-actions">
                      <button type="submit" className="btn-primary">
                        Preparar correo de cotización
                      </button>
                      <p className="form-hint">
                        Se abrirá un borrador en tu cliente de correo para que lo revises y envíes.
                      </p>
                    </div>
                  </form>
                </div>
              </details>

              <details className="disclosure-panel">
                <summary>Preguntas frecuentes sobre encargos web</summary>
                <div className="disclosure-body faq-items">
                  <div>
                    <h3>¿Qué necesitas para empezar?</h3>
                    <p>
                      Cuéntame qué ofreces y qué objetivo tiene el sitio. Logo, fotos y textos
                      pueden integrarse después.
                    </p>
                  </div>
                  <div>
                    <h3>¿Cómo se define el alcance y el tiempo?</h3>
                    <p>
                      En la cotización dejamos por escrito secciones, revisiones y fecha estimada
                      de entrega antes de arrancar.
                    </p>
                  </div>
                  <div>
                    <h3>¿Cómo se realiza el pago?</h3>
                    <p>
                      Como referencia se trabaja con 50% de anticipo y 50% contra entrega; todo
                      queda especificado en la cotización.
                    </p>
                  </div>
                  <div>
                    <h3>¿Incluye dominio, hospedaje o pasarela de pagos?</h3>
                    <p>
                      Son opcionales según el proyecto. Dominio y hospedaje parten de $999 MXN/año
                      y las comisiones de terceros (como pasarelas de pago) van por cuenta del
                      cliente.
                    </p>
                  </div>
                </div>
              </details>
            </div>
          </div>
        </section>

        <section className="section container" id="contacto">
          <div className="contact-block">
            <h2>Contacto</h2>
            <p>
              ¿Tienes en mente un proyecto de software, una colaboración en Linux o un sitio web?
              Escríbeme directo.
            </p>
            <div className="contact-actions">
              <a className="contact-email" href={`mailto:${EMAIL}`}>
                {EMAIL} ↗
              </a>
              <button type="button" className="btn-secondary" onClick={handleCopyEmail}>
                Copiar correo
              </button>
              <span className="copy-status" role="status" aria-live="polite">
                {copyStatus}
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-brand">
            <strong>Fabián Ramírez</strong> · <span className="mono">fyramirez.dev</span>
          </p>
          <nav className="footer-links" aria-label="Enlaces del pie de página">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              GitHub (@FyrmzDevMx) ↗
            </a>
            <a
              href="https://github.com/FyrmzDevMx/spenblet"
              target="_blank"
              rel="noopener noreferrer"
            >
              Spenblet ↗
            </a>
            <a href="https://zorin.com/os/" target="_blank" rel="noopener noreferrer">
              Zorin OS ↗
            </a>
            <a href="activacion-licencias/">Activación de licencias</a>
            <a
              href="https://www.instagram.com/elte_juino/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ilustración: @elte_juino ↗
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
