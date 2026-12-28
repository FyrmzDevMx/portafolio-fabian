import {useMemo, useState} from 'react';
import {demoAsset, formatMxn, portfolioHref} from './utils';

type Species = 'perro' | 'gato';
type Stage = 'joven' | 'adulto' | 'senior';
type HotspotId = 'ojos' | 'dental' | 'vacunas' | 'corazon' | 'digestion' | 'articulaciones';

interface HotspotData {
  id: HotspotId;
  label: string;
  dogPos: {x: number; y: number};
  catPos: {x: number; y: number};
  cadence: Record<Stage, string>;
  checks: Record<Species, string>;
  watchFor: string;
}

const HOTSPOTS: HotspotData[] = [
  {
    id: 'ojos',
    label: 'Ojos y oídos',
    dogPos: {x: 74, y: 24},
    catPos: {x: 71, y: 22},
    cadence: {
      joven: 'Revisión en cada visita de vacunación',
      adulto: '1 vez al año (semestral en orejas caídas)',
      senior: 'Cada 6 meses',
    },
    checks: {
      perro:
        'Evaluamos transparencia corneal, lagrimeo y conducto auditivo para prevenir otitis y cuerpos extraños.',
      gato:
        'Revisamos conjuntiva, secreciones nasales y salud auricular con manejo silencioso y sin estrés.',
    },
    watchFor: 'Enrojecimiento, mal olor en oídos o sacudidas constantes de cabeza.',
  },
  {
    id: 'dental',
    label: 'Salud dental',
    dogPos: {x: 82, y: 37},
    catPos: {x: 79, y: 34},
    cadence: {
      joven: 'Seguimiento de cambio de piezas dentales',
      adulto: 'Evaluación anual de sarro y encías',
      senior: 'Control cada 6 meses',
    },
    checks: {
      perro:
        'Revisión de encías, acumulación de sarro y piezas flojas para evitar infecciones silenciosas.',
      gato:
        'Buscamos gingivitis temprana o lesiones de reabsorción, muy comunes pero fáciles de tratar a tiempo.',
    },
    watchFor: 'Mal aliento persistente, babeo o preferencia por masticar de un solo lado.',
  },
  {
    id: 'vacunas',
    label: 'Inmunidad y vacunas',
    dogPos: {x: 61, y: 39},
    catPos: {x: 59, y: 39},
    cadence: {
      joven: 'Esquema inicial cada 3–4 semanas',
      adulto: 'Refuerzos anuales según estilo de vida',
      senior: 'Refuerzos personalizados con previa revisión',
    },
    checks: {
      perro:
        'Calendario personalizado contra parvovirus, moquillo, rabia y desparasitación interna y externa.',
      gato:
        'Protección triple felina, leucemia (según entorno) y control suave de parásitos internos/externos.',
    },
    watchFor: 'Decaimiento tras salidas, rascado excesivo o falta de esquema actualizado.',
  },
  {
    id: 'corazon',
    label: 'Corazón y pulmones',
    dogPos: {x: 52, y: 52},
    catPos: {x: 51, y: 52},
    cadence: {
      joven: 'Auscultación basal en primera consulta',
      adulto: 'Auscultación en cada chequeo anual',
      senior: 'Chequeo cardiaco y presión cada 6 meses',
    },
    checks: {
      perro:
        'Escuchamos frecuencia, ritmo y sonidos pulmonares para detectar soplos o fatiga temprana.',
      gato:
        'Monitoreo cardiológico sin estrés y control de frecuencia respiratoria en reposo.',
    },
    watchFor: 'Tos seca nocturna, jadeo en reposo o menor energía durante paseos cortos.',
  },
  {
    id: 'digestion',
    label: 'Digestión y peso',
    dogPos: {x: 37, y: 54},
    catPos: {x: 36, y: 55},
    cadence: {
      joven: 'Curva de crecimiento mensual',
      adulto: 'Control de peso e índice corporal anual',
      senior: 'Panel sanguíneo y renal cada 6–12 meses',
    },
    checks: {
      perro:
        'Ajustamos ración, hidratación y calidad de proteína según raza, edad y nivel de actividad.',
      gato:
        'Vigilamos consumo de agua, peso ideal y prevención urinaria clave en gatos de interior.',
    },
    watchFor: 'Cambios bruscos de apetito, mayor consumo de agua o pérdida de peso.',
  },
  {
    id: 'articulaciones',
    label: 'Articulaciones',
    dogPos: {x: 24, y: 69},
    catPos: {x: 25, y: 71},
    cadence: {
      joven: 'Seguimiento de desarrollo óseo en razas medianas/grandes',
      adulto: 'Valoración de postura y movilidad anual',
      senior: 'Revisión articular y plan de confort cada 6 meses',
    },
    checks: {
      perro:
        'Observamos pisada, rodillas, cadera y tono muscular para sostener paseos cómodos toda su vida.',
      gato:
        'Evaluamos movilidad al saltar y flexibilidad de columna con palpación delicada.',
    },
    watchFor: 'Rigidez al levantarse, evitar escaleras o menos interés en saltar.',
  },
];

const ANNUAL_PLANS: Record<Species, Record<Stage, string[]>> = {
  perro: {
    joven: [
      'Esquema completo de vacunación cachorro y rabia',
      'Desparasitación mensual según peso',
      'Seguimiento de dentición y orientación de socialización',
      'Plan de nutrición para crecimiento saludable',
    ],
    adulto: [
      'Chequeo físico integral una vez al año',
      'Refuerzos de vacunas y protección antiparasitaria',
      'Limpieza y revisión dental preventiva',
      'Control de índice corporal y actividad física',
    ],
    senior: [
      'Consulta preventiva cada 6 meses',
      'Perfil sanguíneo, hepático y renal anual',
      'Revisión cardiaca y de presión arterial',
      'Manejo de confort articular y descanso en casa',
    ],
  },
  gato: {
    joven: [
      'Esquema triple felina y valoración de entorno',
      'Revisión libre de estrés para primera adaptación',
      'Desparasitación interna y externa suave',
      'Asesoría de arenero, hidratación y enriquecimiento',
    ],
    adulto: [
      'Revisión física anual en sala silenciosa',
      'Control preventivo renal y urinario',
      'Evaluación dental y de encías',
      'Seguimiento de peso e hidratación en interior',
    ],
    senior: [
      'Chequeo geriátrico cada 6 meses',
      'Panel renal, tiroides y presión arterial',
      'Evaluación articular y confort en altura/accesos',
      'Ajuste nutricional digestivo y fácil de masticar',
    ],
  },
};

const VET_SERVICES = [
  {id: 'preventiva', name: 'Consulta preventiva', price: 450, duration: '40 min'},
  {id: 'vacuna', name: 'Vacunación + revisión', price: 580, duration: '35 min'},
  {id: 'dental', name: 'Revisión y profilaxis dental', price: 1200, duration: '60 min'},
  {id: 'senior', name: 'Chequeo geriátrico completo', price: 1450, duration: '70 min'},
];

const TEMPERAMENTS = [
  {id: 'sociable', label: 'Sociable'},
  {id: 'nervioso', label: 'Nervioso · ingreso directo'},
  {id: 'primera', label: 'Primera consulta'},
  {id: 'movilidad', label: 'Movilidad reducida'},
];

const TIME_WINDOWS = ['09:30–11:00', '12:00–14:00', '16:00–18:00'];

function DogSilhouette() {
  return (
    <svg viewBox="0 0 240 180" className="vet-animal-svg" aria-hidden="true">
      <path
        d="M44 82 C34 72 28 54 34 46 C42 52 46 66 52 74
           C72 68 106 66 132 62
           C142 58 148 44 158 34
           C166 26 178 24 186 28
           L192 22 C196 30 198 38 196 44
           C206 46 212 52 210 60
           C206 66 196 68 186 68
           C178 82 168 92 162 104
           L164 148 C164 154 152 154 150 148 L146 112
           C132 114 114 114 96 112
           L94 148 C92 154 80 154 80 148 L80 112
           L66 110 L60 148 C58 154 46 154 46 148 L52 104
           C46 98 44 90 44 82 Z"
        fill="#dde5d4"
        stroke="#274738"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M178 36 C176 44 174 52 180 56"
        fill="none"
        stroke="#274738"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="187" cy="41" r="2.6" fill="#183128" />
    </svg>
  );
}

function CatSilhouette() {
  return (
    <svg viewBox="0 0 240 180" className="vet-animal-svg" aria-hidden="true">
      <path
        d="M42 98 C24 88 22 60 32 48 C38 42 42 52 38 62 C34 74 40 84 52 88
           C72 78 106 72 134 68
           C144 58 148 40 154 28
           L160 16 L172 30 C178 29 182 29 186 30 L196 16 L198 36
           C204 42 206 50 202 58
           C196 66 184 68 174 68
           C166 84 158 98 156 114
           L158 148 C158 154 146 154 145 148 L142 114
           C124 118 102 118 84 114
           L82 148 C80 154 70 154 70 148 L70 112
           L58 112 L54 148 C52 154 42 154 44 148 L48 110
           C44 106 42 102 42 98 Z"
        fill="#dde5d4"
        stroke="#274738"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="182" cy="44" r="2.6" fill="#183128" />
      <path
        d="M198 52 L212 50 M198 56 L212 59"
        stroke="#274738"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function VeterinariaDemo() {
  const [species, setSpecies] = useState<Species>('perro');
  const [stage, setStage] = useState<Stage>('adulto');
  const [hotspotId, setHotspotId] = useState<HotspotId>('corazon');

  // Visit pass state
  const [petName, setPetName] = useState('Milo');
  const [serviceId, setServiceId] = useState(VET_SERVICES[0].id);
  const [temperamentId, setTemperamentId] = useState(TEMPERAMENTS[1].id);
  const [timeWindow, setTimeWindow] = useState(TIME_WINDOWS[0]);

  const activeHotspot = useMemo(
    () => HOTSPOTS.find(h => h.id === hotspotId) ?? HOTSPOTS[0],
    [hotspotId],
  );
  const activeService = useMemo(
    () => VET_SERVICES.find(s => s.id === serviceId) ?? VET_SERVICES[0],
    [serviceId],
  );
  const activeTemperament = useMemo(
    () => TEMPERAMENTS.find(t => t.id === temperamentId) ?? TEMPERAMENTS[0],
    [temperamentId],
  );

  const stageLabel =
    stage === 'joven'
      ? species === 'perro'
        ? 'Cachorro (0–12 meses)'
        : 'Gatito (0–12 meses)'
      : stage === 'adulto'
        ? 'Adulto (1–7 años)'
        : 'Senior (7+ años)';

  const mailBooking = `mailto:fabianyaelramirez@gmail.com?subject=${encodeURIComponent(
    `Cita clínica (demo Clínica Nido) — ${petName || 'Mi mascota'}`,
  )}&body=${encodeURIComponent(
    `Hola, probé la demo interactiva de Clínica Nido.\nEspecie: ${species}\nNombre: ${petName || 'Sin especificar'}\nServicio: ${activeService.name} (${formatMxn(activeService.price)})\nManejo: ${activeTemperament.label}\nHorario sugerido: ${timeWindow}`,
  )}`;

  return (
    <div className="vet-page">
      <header className="vet-header">
        <div className="demo-wrap vet-header-inner">
          <a href="#inicio" className="vet-brand">
            <span className="vet-brand-dot" aria-hidden="true" />
            Clínica Nido
          </a>
          <nav className="vet-nav" aria-label="Navegación clínica">
            <a href="#mapa">Mapa de bienestar</a>
            <a href="#pase">Agendar visita</a>
            <a href={portfolioHref()} className="vet-back-link">
              ← Portafolio
            </a>
          </nav>
        </div>
      </header>

      <main id="inicio">
        <section className="vet-hero demo-wrap">
          <div className="vet-hero-copy">
            <p className="vet-eyebrow">MEDICINA VETERINARIA PREVENTIVA</p>
            <h1>Cuidamos su calma antes que cualquier síntoma.</h1>
            <p className="vet-lead">
              Explora el mapa interactivo por especie y etapa de vida para conocer qué revisamos
              en cada consulta preventiva y cómo preparar una visita sin estrés.
            </p>
            <div className="vet-hero-actions">
              <a href="#mapa" className="vet-btn-primary">
                Explorar mapa de bienestar ↓
              </a>
              <a href="#pase" className="vet-btn-ghost">
                Crear pase de visita
              </a>
            </div>
          </div>

          <figure className="vet-hero-photo">
            <img
              src={demoAsset('veterinaria-consulta.webp')}
              alt="Médica veterinaria atendiendo con calma a un perro en consulta"
              decoding="async"
            />
          </figure>
        </section>

        {/* Interactive Anatomical Wellness Explorer */}
        <section className="vet-map-section" id="mapa">
          <div className="demo-wrap">
            <div className="vet-sec-head">
              <div>
                <p className="vet-eyebrow">EXPLORADOR CLÍNICO</p>
                <h2>Mapa interactivo de bienestar</h2>
              </div>
              <div className="vet-controls">
                <div className="vet-segmented" role="group" aria-label="Elegir especie">
                  <button
                    type="button"
                    aria-pressed={species === 'perro'}
                    className={species === 'perro' ? 'is-active' : ''}
                    onClick={() => setSpecies('perro')}
                  >
                    Perro
                  </button>
                  <button
                    type="button"
                    aria-pressed={species === 'gato'}
                    className={species === 'gato' ? 'is-active' : ''}
                    onClick={() => setSpecies('gato')}
                  >
                    Gato
                  </button>
                </div>

                <div className="vet-segmented" role="group" aria-label="Elegir etapa de vida">
                  {(
                    [
                      ['joven', species === 'perro' ? 'Cachorro' : 'Gatito'],
                      ['adulto', 'Adulto'],
                      ['senior', 'Senior'],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={stage === id}
                      className={stage === id ? 'is-active' : ''}
                      onClick={() => setStage(id)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="vet-map-grid">
              <div className="vet-diagram-card">
                <div className="vet-diagram-stage">
                  {species === 'perro' ? <DogSilhouette /> : <CatSilhouette />}
                  {HOTSPOTS.map((spot, idx) => {
                    const pos = species === 'perro' ? spot.dogPos : spot.catPos;
                    const active = spot.id === hotspotId;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        className={`vet-hotspot${active ? ' is-active' : ''}`}
                        style={{left: `${pos.x}%`, top: `${pos.y}%`}}
                        aria-pressed={active}
                        aria-label={`Ver información de ${spot.label}`}
                        onClick={() => setHotspotId(spot.id)}
                      >
                        <span>{idx + 1}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="vet-hotspot-pills" role="tablist" aria-label="Áreas de revisión">
                  {HOTSPOTS.map((spot, idx) => (
                    <button
                      key={spot.id}
                      type="button"
                      role="tab"
                      aria-selected={spot.id === hotspotId}
                      className={`vet-pill${spot.id === hotspotId ? ' is-active' : ''}`}
                      onClick={() => setHotspotId(spot.id)}
                    >
                      <strong>0{idx + 1}</strong> {spot.label}
                    </button>
                  ))}
                </div>
              </div>

              <aside className="vet-info-card" aria-live="polite">
                <p className="vet-card-tag">
                  {species === 'perro' ? 'Perro' : 'Gato'} · {stageLabel}
                </p>
                <h3>{activeHotspot.label}</h3>
                <p className="vet-info-desc">{activeHotspot.checks[species]}</p>

                <div className="vet-info-row">
                  <span>Frecuencia sugerida</span>
                  <strong>{activeHotspot.cadence[stage]}</strong>
                </div>
                <div className="vet-info-row">
                  <span>Señales para observar en casa</span>
                  <p>{activeHotspot.watchFor}</p>
                </div>

                <div className="vet-annual-plan">
                  <h4>Plan anual sugerido</h4>
                  <ul>
                    {ANNUAL_PLANS[species][stage].map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Calm Visit Pass Builder */}
        <section className="vet-pass-section demo-wrap" id="pase">
          <div className="vet-pass-grid">
            <div className="vet-pass-form">
              <p className="vet-eyebrow">CONSTRUCTOR DE VISITA</p>
              <h2>Prepara una consulta sin estrés.</h2>
              <p className="vet-lead-sm">
                Personaliza el manejo y servicio para generar un pase de visita listo para
                enviar por correo.
              </p>

              <div className="vet-field">
                <label htmlFor="vet-pet-name">Nombre de tu compañero</label>
                <input
                  id="vet-pet-name"
                  type="text"
                  value={petName}
                  onChange={e => setPetName(e.target.value)}
                  placeholder="Ej. Milo o Nube"
                />
              </div>

              <div className="vet-field">
                <span className="vet-label">¿Cómo se siente en consulta?</span>
                <div className="vet-option-grid">
                  {TEMPERAMENTS.map(t => (
                    <button
                      key={t.id}
                      type="button"
                      className={`vet-choice${temperamentId === t.id ? ' is-active' : ''}`}
                      aria-pressed={temperamentId === t.id}
                      onClick={() => setTemperamentId(t.id)}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="vet-field">
                <span className="vet-label">Servicio</span>
                <div className="vet-service-list">
                  {VET_SERVICES.map(s => (
                    <button
                      key={s.id}
                      type="button"
                      className={`vet-service-btn${serviceId === s.id ? ' is-active' : ''}`}
                      aria-pressed={serviceId === s.id}
                      onClick={() => setServiceId(s.id)}
                    >
                      <span>
                        <strong>{s.name}</strong>
                        <small>{s.duration}</small>
                      </span>
                      <span className="vet-price">{formatMxn(s.price)}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="vet-field">
                <span className="vet-label">Ventana de horario</span>
                <div className="vet-option-grid">
                  {TIME_WINDOWS.map(w => (
                    <button
                      key={w}
                      type="button"
                      className={`vet-choice${timeWindow === w ? ' is-active' : ''}`}
                      aria-pressed={timeWindow === w}
                      onClick={() => setTimeWindow(w)}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <aside className="vet-ticket" aria-label="Vista previa del pase de visita">
              <div className="vet-ticket-top">
                <span>PASE DE VISITA CLÍNICA</span>
                <span>{species === 'perro' ? 'CANINO' : 'FELINO'}</span>
              </div>
              <h3>{petName.trim() || 'Tu mascota'}</h3>
              <p className="vet-ticket-sub">{stageLabel}</p>

              <dl className="vet-ticket-dl">
                <div>
                  <dt>Servicio</dt>
                  <dd>{activeService.name}</dd>
                </div>
                <div>
                  <dt>Duración aprox.</dt>
                  <dd>{activeService.duration}</dd>
                </div>
                <div>
                  <dt>Protocolo</dt>
                  <dd>{activeTemperament.label}</dd>
                </div>
                <div>
                  <dt>Horario</dt>
                  <dd>{timeWindow}</dd>
                </div>
                <div>
                  <dt>Inversión</dt>
                  <dd className="vet-ticket-price">{formatMxn(activeService.price)}</dd>
                </div>
              </dl>

              <a className="vet-btn-primary vet-ticket-cta" href={mailBooking}>
                Enviar solicitud de cita ↗
              </a>
              <p className="vet-disclaimer">
                Demo conceptual interactiva creada por Fabián Ramírez.
              </p>
            </aside>
          </div>
        </section>
      </main>

      <footer className="vet-footer">
        <div className="demo-wrap vet-footer-inner">
          <span>Clínica Nido · Muestra conceptual veterinaria</span>
          <a href={portfolioHref()}>Volver a fyramirez.dev ↗</a>
        </div>
      </footer>
    </div>
  );
}
