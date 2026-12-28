import {useMemo, useState} from 'react';
import {demoAsset, formatMxn, portfolioHref} from './utils';

interface SuiteSpec {
  id: string;
  code: string;
  name: string;
  wing: string;
  area: string;
  light: string;
  rate: number;
  maxGuests: number;
  photo: string;
  alt: string;
  description: string;
  features: string[];
  rect: {x: number; y: number; w: number; h: number};
}

const SUITES: SuiteSpec[] = [
  {
    id: 'terraza',
    code: '01',
    name: 'Suite Terraza Norte',
    wing: 'Ala Norte',
    area: '46 m²',
    light: 'Luz de mañana',
    rate: 3400,
    maxGuests: 2,
    photo: 'hotel-terraza.webp',
    alt: 'Terraza privada con vista panorámica y luz suave',
    description:
      'Orientada al amanecer con terraza privada, muros de cal pulida y bancas de madera de parota.',
    features: ['Terraza privada', 'Cama King', 'Cafetera de prensa', 'Ducha de lluvia'],
    rect: {x: 60, y: 36, w: 280, h: 78},
  },
  {
    id: 'patio',
    code: '02',
    name: 'Habitación Patio Central',
    wing: 'Ala Poniente',
    area: '34 m²',
    light: 'Sombra fresca',
    rate: 2650,
    maxGuests: 2,
    photo: 'hotel-patio.webp',
    alt: 'Galería frente al patio central iluminado',
    description:
      'A pasos de la fuente y el olivo central. Pensada para leer en la galería y dormir en silencio.',
    features: ['Acceso directo al patio', 'Cama Queen', 'Ropa de lino', 'Ventanal alto'],
    rect: {x: 34, y: 126, w: 92, h: 162},
  },
  {
    id: 'jardin',
    code: '03',
    name: 'Estudio Jardín',
    wing: 'Ala Oriente',
    area: '38 m²',
    light: 'Sol de tarde',
    rate: 2950,
    maxGuests: 3,
    photo: 'hotel-habitacion.webp',
    alt: 'Interior minimalista de habitación boutique con luz natural',
    description:
      'Recibe el tono dorado de la tarde sobre yeso natural. Incluye tina de piedra y rincón de descanso.',
    features: ['Tina de piedra', 'Cama King', 'Sofá de lectura', 'Botánica local'],
    rect: {x: 274, y: 126, w: 92, h: 162},
  },
  {
    id: 'loft',
    code: '04',
    name: 'Loft Azotea',
    wing: 'Nivel Superior',
    area: '54 m²',
    light: 'Vista 360°',
    rate: 4100,
    maxGuests: 4,
    photo: 'hotel-terraza.webp',
    alt: 'Loft elevado con terraza y vista abierta',
    description:
      'El punto más alto de la casa: chimenea exterior, vista de 360° y espacio amplio para estadías largas.',
    features: ['Chimenea exterior', 'Vista 360°', 'Sala independiente', '2 camas / King'],
    rect: {x: 60, y: 300, w: 280, h: 74},
  },
];

const MOMENTS = [
  {t: 10, label: '07:15 Amanecer'},
  {t: 45, label: '13:00 Sol de patio'},
  {t: 72, label: '18:35 Hora dorada'},
  {t: 95, label: '21:45 Noche'},
];

const ADDONS = [
  {id: 'cena', label: 'Cena en el patio (2 personas)', price: 950},
  {id: 'traslado', label: 'Traslado privado ida', price: 750},
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpColor(hexA: string, hexB: string, t: number): string {
  const pa = parseInt(hexA.slice(1), 16);
  const pb = parseInt(hexB.slice(1), 16);
  const r = Math.round(lerp((pa >> 16) & 255, (pb >> 16) & 255, t));
  const g = Math.round(lerp((pa >> 8) & 255, (pb >> 8) & 255, t));
  const b = Math.round(lerp(pa & 255, pb & 255, t));
  return `rgb(${r}, ${g}, ${b})`;
}

export function HotelDemo() {
  const [timePos, setTimePos] = useState(45); // 0..100 across the day
  const [suiteId, setSuiteId] = useState(SUITES[0].id);
  const [nights, setNights] = useState(2);
  const [guests, setGuests] = useState(2);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const activeSuite = useMemo(
    () => SUITES.find(s => s.id === suiteId) ?? SUITES[0],
    [suiteId],
  );

  // Continuous ambient interpolation from morning limestone -> midday chalk -> golden adobe -> candlelit night
  const atmosphere = useMemo(() => {
    const u = timePos / 100;
    const isNight = timePos >= 78;

    let bg = '#faf7f1';
    let surface = '#ffffff';
    let border = '#e3dcd0';
    let ink = '#211c17';
    let muted = '#675c50';
    let accent = '#9c5a2c';

    if (u < 0.35) {
      const k = u / 0.35;
      bg = lerpColor('#f2ece1', '#faf7f1', k);
      surface = lerpColor('#fbf8f3', '#ffffff', k);
      border = lerpColor('#dbd2c4', '#e3dcd0', k);
    } else if (u < 0.7) {
      const k = (u - 0.35) / 0.35;
      bg = lerpColor('#faf7f1', '#efe0cf', k);
      surface = lerpColor('#ffffff', '#f7ede0', k);
      border = lerpColor('#e3dcd0', '#d4bea6', k);
      accent = lerpColor('#9c5a2c', '#b45a1f', k);
    } else {
      const k = Math.min(1, (u - 0.7) / 0.3);
      bg = lerpColor('#efe0cf', '#16181d', k);
      surface = lerpColor('#f7ede0', '#1f232b', k);
      border = lerpColor('#d4bea6', '#333946', k);
      ink = lerpColor('#211c17', '#f3ede3', k);
      muted = lerpColor('#675c50', '#b2aba0', k);
      accent = lerpColor('#b45a1f', '#e2aa5a', k);
    }

    // Clock string from 06:30 to 22:30
    const totalMinutes = Math.round(lerp(6 * 60 + 30, 22 * 60 + 30, u));
    const hh = String(Math.floor(totalMinutes / 60)).padStart(2, '0');
    const mm = String(totalMinutes % 60).padStart(2, '0');

    let ritual = 'Café de olla en la terraza';
    let temp = '19 °C';
    let heroPhoto = 'hotel-terraza.webp';
    if (timePos >= 25 && timePos < 60) {
      ritual = 'Sombra fresca junto a la fuente';
      temp = '27 °C';
      heroPhoto = 'hotel-terraza.webp';
    } else if (timePos >= 60 && timePos < 80) {
      ritual = 'Hora dorada y mezcal de cortesía';
      temp = '23 °C';
      heroPhoto = 'hotel-habitacion.webp';
    } else if (timePos >= 80) {
      ritual = 'Faroles encendidos y silencio';
      temp = '18 °C';
      heroPhoto = 'hotel-patio.webp';
    }

    // Sun arc coordinates along semi-circle SVG (viewBox 0 0 260 90)
    const arcAngle = Math.PI * (1 - u);
    const sunX = 130 + Math.cos(arcAngle) * 102;
    const sunY = 76 - Math.sin(arcAngle) * 58;

    return {
      bg,
      surface,
      border,
      ink,
      muted,
      accent,
      clock: `${hh}:${mm}`,
      ritual,
      temp,
      heroPhoto,
      sunX,
      sunY,
      isNight,
      shadowShift: (u - 0.5) * 48,
      shadeOpacity: isNight ? 0.45 : u > 0.62 ? 0.18 : 0.08,
    };
  }, [timePos]);

  function toggleAddon(id: string) {
    setSelectedAddons(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id],
    );
  }

  const addonsTotal = selectedAddons.reduce((sum, id) => {
    const found = ADDONS.find(a => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);
  const grandTotal = activeSuite.rate * nights + addonsTotal;

  const mailBooking = `mailto:fabianyaelramirez@gmail.com?subject=${encodeURIComponent(
    `Disponibilidad (demo Casa Lumbre) — ${activeSuite.name}`,
  )}&body=${encodeURIComponent(
    `Hola, probé la demo interactiva de Casa Lumbre.\nHabitación: ${activeSuite.name}\nNoches: ${nights}\nHuéspedes: ${guests}\nExtras: ${
      selectedAddons.length > 0 ? selectedAddons.join(', ') : 'Ninguno'
    }\nTotal estimado: ${formatMxn(grandTotal)}`,
  )}`;

  return (
    <div
      className="hotel-page"
      style={{
        ['--hotel-bg' as string]: atmosphere.bg,
        ['--hotel-surface' as string]: atmosphere.surface,
        ['--hotel-border' as string]: atmosphere.border,
        ['--hotel-ink' as string]: atmosphere.ink,
        ['--hotel-muted' as string]: atmosphere.muted,
        ['--hotel-accent' as string]: atmosphere.accent,
      }}
    >
      <header className="hotel-header">
        <div className="demo-wrap hotel-header-inner">
          <a href="#inicio" className="hotel-brand">
            CASA LUMBRE
          </a>
          <nav className="hotel-nav" aria-label="Navegación hotel">
            <a href="#luz">Ritmo de la luz</a>
            <a href="#plano">Plano y suites</a>
            <a href={portfolioHref()} className="hotel-back-link">
              ← Portafolio
            </a>
          </nav>
        </div>
      </header>

      <main id="inicio">
        {/* Hero with live Sun-Arc atmosphere dial */}
        <section className="hotel-hero demo-wrap" id="luz">
          <div className="hotel-hero-copy">
            <p className="hotel-eyebrow">HOTEL BOUTIQUE · 18.92° N, 99.23° O</p>
            <h1>La luz cambia la casa cada hora.</h1>
            <p className="hotel-lead">
              Desliza el control solar para recorrer el patio desde el amanecer hasta la noche
              de faroles.
            </p>

            <div className="hotel-dial-card">
              <svg viewBox="0 0 260 90" className="hotel-arc-svg" aria-hidden="true">
                <path
                  d="M28 76 A102 58 0 0 1 232 76"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.22"
                  strokeDasharray="4 5"
                  strokeWidth="1.5"
                />
                <line
                  x1="18"
                  y1="76"
                  x2="242"
                  y2="76"
                  stroke="currentColor"
                  strokeOpacity="0.2"
                  strokeWidth="1"
                />
                <circle
                  cx={atmosphere.sunX}
                  cy={atmosphere.sunY}
                  r="9"
                  fill={atmosphere.accent}
                />
              </svg>

              <div className="hotel-readout">
                <strong className="hotel-clock">{atmosphere.clock}</strong>
                <span className="hotel-temp">{atmosphere.temp}</span>
                <p>{atmosphere.ritual}</p>
              </div>

              <label className="hotel-slider-label" htmlFor="sun-slider">
                <span>Hora del día</span>
                <input
                  id="sun-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={timePos}
                  onChange={e => setTimePos(Number(e.target.value))}
                />
              </label>

              <div className="hotel-moment-btns">
                {MOMENTS.map(m => (
                  <button
                    key={m.label}
                    type="button"
                    className={Math.abs(timePos - m.t) <= 8 ? 'is-active' : ''}
                    onClick={() => setTimePos(m.t)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="hotel-hero-frame">
            <img
              src={demoAsset(atmosphere.heroPhoto)}
              alt="Patio y terraza de Casa Lumbre"
              decoding="async"
            />
            <div
              className="hotel-pergola-overlay"
              style={{
                opacity: atmosphere.shadeOpacity,
                backgroundPositionX: `${atmosphere.shadowShift}px`,
              }}
              aria-hidden="true"
            />
          </div>
        </section>

        {/* Architectural Floorplan Suite Picker + Stay Folio */}
        <section className="hotel-plan-section" id="plano">
          <div className="demo-wrap">
            <div className="hotel-sec-head">
              <p className="hotel-eyebrow">PLANTA NIVEL PATIO · N ↑</p>
              <h2>Elige tu ala en el plano.</h2>
              <p>Toca cualquier habitación en el mapa arquitectónico para ver luz, área y tarifa.</p>
            </div>

            <div className="hotel-plan-grid">
              <div className="hotel-blueprint-card">
                <svg
                  viewBox="0 0 400 410"
                  className="hotel-blueprint-svg"
                  role="img"
                  aria-label="Plano arquitectónico interactivo de Casa Lumbre con 4 habitaciones alrededor del patio central"
                >
                  {/* Outer walls */}
                  <rect
                    x="22"
                    y="24"
                    width="356"
                    height="362"
                    rx="4"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.25"
                    strokeWidth="2"
                  />

                  {/* Central courtyard & fountain */}
                  <rect
                    x="138"
                    y="126"
                    width="124"
                    height="162"
                    rx="2"
                    fill="currentColor"
                    fillOpacity="0.04"
                    stroke="currentColor"
                    strokeOpacity="0.2"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx="200"
                    cy="207"
                    r="24"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="200"
                    cy="207"
                    r="5"
                    fill={atmosphere.accent}
                  />
                  <text
                    x="200"
                    y="256"
                    textAnchor="middle"
                    className="hotel-plan-label"
                  >
                    PATIO · FUENTE
                  </text>

                  {/* Clickable Suite Wings */}
                  {SUITES.map(suite => {
                    const active = suite.id === suiteId;
                    return (
                      <g
                        key={suite.id}
                        className="hotel-wing-group"
                        onClick={() => setSuiteId(suite.id)}
                      >
                        <rect
                          x={suite.rect.x}
                          y={suite.rect.y}
                          width={suite.rect.w}
                          height={suite.rect.h}
                          rx="3"
                          fill={active ? atmosphere.accent : 'currentColor'}
                          fillOpacity={active ? 0.22 : 0.06}
                          stroke={active ? atmosphere.accent : 'currentColor'}
                          strokeOpacity={active ? 1 : 0.35}
                          strokeWidth={active ? 2.5 : 1.2}
                        />
                        <text
                          x={suite.rect.x + suite.rect.w / 2}
                          y={suite.rect.y + suite.rect.h / 2 - 4}
                          textAnchor="middle"
                          className="hotel-wing-code"
                          fill="currentColor"
                        >
                          {suite.code}
                        </text>
                        <text
                          x={suite.rect.x + suite.rect.w / 2}
                          y={suite.rect.y + suite.rect.h / 2 + 14}
                          textAnchor="middle"
                          className="hotel-wing-name"
                          fill="currentColor"
                        >
                          {suite.wing}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="hotel-suite-tabs" role="tablist" aria-label="Suites de Casa Lumbre">
                  {SUITES.map(s => (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={s.id === suiteId}
                      className={s.id === suiteId ? 'is-active' : ''}
                      onClick={() => setSuiteId(s.id)}
                    >
                      <span>{s.code}</span> {s.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="hotel-detail-col">
                <article className="hotel-suite-card">
                  <img
                    src={demoAsset(activeSuite.photo)}
                    alt={activeSuite.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="hotel-suite-body">
                    <p className="hotel-eyebrow">
                      {activeSuite.wing} · {activeSuite.area} · {activeSuite.light}
                    </p>
                    <h3>{activeSuite.name}</h3>
                    <p>{activeSuite.description}</p>
                    <ul className="hotel-features">
                      {activeSuite.features.map(f => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </div>
                </article>

                <aside className="hotel-folio-card" aria-label="Calculadora de estancia">
                  <div className="hotel-folio-head">
                    <span>FOLIO DE ESTANCIA</span>
                    <strong>{formatMxn(activeSuite.rate)} / noche</strong>
                  </div>

                  <div className="hotel-steppers">
                    <div className="hotel-step-box">
                      <span>Noches</span>
                      <div>
                        <button
                          type="button"
                          aria-label="Menos noches"
                          onClick={() => setNights(n => Math.max(1, n - 1))}
                        >
                          −
                        </button>
                        <strong>{nights}</strong>
                        <button
                          type="button"
                          aria-label="Más noches"
                          onClick={() => setNights(n => Math.min(7, n + 1))}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="hotel-step-box">
                      <span>Huéspedes</span>
                      <div>
                        <button
                          type="button"
                          aria-label="Menos huéspedes"
                          onClick={() => setGuests(g => Math.max(1, g - 1))}
                        >
                          −
                        </button>
                        <strong>{guests}</strong>
                        <button
                          type="button"
                          aria-label="Más huéspedes"
                          onClick={() =>
                            setGuests(g => Math.min(activeSuite.maxGuests, g + 1))
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="hotel-addons">
                    {ADDONS.map(addon => (
                      <label key={addon.id} className="hotel-addon-item">
                        <input
                          type="checkbox"
                          checked={selectedAddons.includes(addon.id)}
                          onChange={() => toggleAddon(addon.id)}
                        />
                        <span>{addon.label}</span>
                        <strong>+{formatMxn(addon.price)}</strong>
                      </label>
                    ))}
                  </div>

                  <div className="hotel-total">
                    <span>Total estimado ({nights} {nights === 1 ? 'noche' : 'noches'})</span>
                    <strong>{formatMxn(grandTotal)}</strong>
                  </div>

                  <a className="hotel-cta" href={mailBooking}>
                    Consultar disponibilidad ↗
                  </a>
                  <p className="hotel-disclaimer">
                    Demo conceptual interactiva creada por Fabián Ramírez.
                  </p>
                </aside>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="hotel-footer">
        <div className="demo-wrap hotel-footer-inner">
          <span>Casa Lumbre · Muestra conceptual de hotel boutique</span>
          <a href={portfolioHref()}>Volver a fyramirez.dev ↗</a>
        </div>
      </footer>
    </div>
  );
}
