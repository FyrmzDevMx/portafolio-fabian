import {useMemo, useState} from 'react';
import {BottleStage360, type WineSpec} from './BottleStage360';
import {demoAsset, formatMxn, portfolioHref} from './utils';

const WINES: WineSpec[] = [
  {
    id: 'tinto',
    index: '01 / 06',
    name: 'Bruma Tinto',
    labelLine1: 'BRUMA',
    labelLine2: 'Nebbiolo de Altura',
    varietal: 'Nebbiolo de altura',
    vintage: 'COSECHA 2023',
    abv: '13.8%',
    temp: '15–17 °C',
    altitude: '2,280 MSNM',
    lot: 'LOTE 019',
    stageBg: '#1b1214',
    ink: '#f3ece1',
    mutedInk: 'rgba(243, 236, 225, 0.72)',
    isDarkStage: true,
    glassDark: '#140808',
    glassMid: '#3e1214',
    glassHighlight: '#6e2224',
    liquidBase: '#2c070a',
    liquidBright: '#6f141b',
    foilBase: '#1b1616',
    foilHighlight: '#6e5641',
    labelBg: '#f4eee3',
    labelInk: '#1c1513',
    labelAccent: '#7d2923',
    motif: 'mountain',
    notes:
      'Cereza negra, pétalo de rosa seca, pimienta recién molida y estructura firme pensada para sobremesas largas.',
    pairing: 'Asados al carbón, hongos a la parrilla y pasta con ragú.',
    pairings: ['asado', 'quesos'],
    stats: {cuerpo: 88, acidez: 76, tanino: 84, aromatico: 80},
    priceMxn: 640,
  },
  {
    id: 'reserva',
    index: '02 / 06',
    name: 'Gran Reserva',
    labelLine1: 'RESERVA',
    labelLine2: 'Roble Francés',
    varietal: 'Roble francés · 24 meses',
    vintage: 'COSECHA 2021',
    abv: '14.2%',
    temp: '16–18 °C',
    altitude: '2,350 MSNM',
    lot: 'LOTE 003',
    stageBg: '#161412',
    ink: '#f3ece1',
    mutedInk: 'rgba(243, 236, 225, 0.72)',
    isDarkStage: true,
    glassDark: '#100908',
    glassMid: '#2a1612',
    glassHighlight: '#542c24',
    liquidBase: '#22080b',
    liquidBright: '#5c141c',
    foilBase: '#5e4720',
    foilHighlight: '#bfa065',
    labelBg: '#f1eadc',
    labelInk: '#1b1612',
    labelAccent: '#8a6830',
    motif: 'oak',
    notes:
      'Cacao amargo, ciruela pasa, cedro fino y tabaco suave. Crianza larga para decantar y compartir sin prisa.',
    pairing: 'Cortes madurados, moles complejos y tabla de quesos añejos.',
    pairings: ['asado', 'quesos'],
    stats: {cuerpo: 96, acidez: 68, tanino: 92, aromatico: 85},
    priceMxn: 980,
  },
  {
    id: 'blanco',
    index: '03 / 06',
    name: 'Viento Blanco',
    labelLine1: 'VIENTO',
    labelLine2: 'Chenin Blanc',
    varietal: 'Chenin Blanc sobre lías',
    vintage: 'COSECHA 2025',
    abv: '12.2%',
    temp: '8–10 °C',
    altitude: '2,040 MSNM',
    lot: 'LOTE 061',
    stageBg: '#1a201b',
    ink: '#f2efe6',
    mutedInk: 'rgba(242, 239, 230, 0.72)',
    isDarkStage: true,
    glassDark: '#141e12',
    glassMid: '#354824',
    glassHighlight: '#687d44',
    liquidBase: '#778332',
    liquidBright: '#c9d17b',
    foilBase: '#22281e',
    foilHighlight: '#5e6b54',
    labelBg: '#f6f3ea',
    labelInk: '#1b2018',
    labelAccent: '#5f6f46',
    motif: 'wind',
    notes:
      'Toronja blanca, manzana verde, hierba fresca y una acidez vibrante que limpia el paladar desde el primer trago.',
    pairing: 'Ceviches, aguachiles, ostiones y ensaladas cítricas.',
    pairings: ['ceviche', 'mariscos'],
    stats: {cuerpo: 42, acidez: 94, tanino: 12, aromatico: 82},
    priceMxn: 490,
  },
  {
    id: 'rosado',
    index: '04 / 06',
    name: 'Rosado de Guarda',
    labelLine1: 'ROSADO',
    labelLine2: 'Grenache de Altura',
    varietal: 'Grenache prensado directo',
    vintage: 'COSECHA 2025',
    abv: '12.0%',
    temp: '8–10 °C',
    altitude: '1,980 MSNM',
    lot: 'LOTE 033',
    stageBg: '#241918',
    ink: '#f5ede9',
    mutedInk: 'rgba(245, 237, 233, 0.72)',
    isDarkStage: true,
    glassDark: '#3c1c1b',
    glassMid: '#8f4c47',
    glassHighlight: '#d6988e',
    liquidBase: '#9e4d47',
    liquidBright: '#d98f86',
    foilBase: '#2c1e1d',
    foilHighlight: '#7a5853',
    labelBg: '#f7f0ec',
    labelInk: '#221716',
    labelAccent: '#944a42',
    motif: 'coral',
    notes:
      'Fresa silvestre, guayaba rosa, cáscara de sandía y un perfil seco, ligero y súper fresco para la tarde.',
    pairing: 'Mariscos a la plancha, pizzas de masa madre y charcutería.',
    pairings: ['mariscos', 'ceviche', 'especiada'],
    stats: {cuerpo: 48, acidez: 82, tanino: 20, aromatico: 86},
    priceMxn: 470,
  },
  {
    id: 'espumoso',
    index: '05 / 06',
    name: 'Espumoso Brut',
    labelLine1: 'BRUT',
    labelLine2: 'Método Tradicional',
    varietal: 'Método tradicional · 18 meses',
    vintage: 'COSECHA 2023',
    abv: '12.5%',
    temp: '6–8 °C',
    altitude: '2,320 MSNM',
    lot: 'LOTE 008',
    stageBg: '#141c19',
    ink: '#f3efe6',
    mutedInk: 'rgba(243, 239, 230, 0.72)',
    isDarkStage: true,
    glassDark: '#0b1813',
    glassMid: '#1e3e33',
    glassHighlight: '#467060',
    liquidBase: '#7c6d32',
    liquidBright: '#ccb874',
    foilBase: '#695428',
    foilHighlight: '#c9ad68',
    labelBg: '#f5f0e4',
    labelInk: '#16201c',
    labelAccent: '#8d7138',
    motif: 'bubbles',
    hasBubbles: true,
    notes:
      'Burbuja fina y constante, notas de pan brioche tostado, pera fresca y almendra blanca con final crujiente.',
    pairing: 'Brindis, ostiones frescos, quesos cremosos y tardes de celebración.',
    pairings: ['brindis', 'mariscos'],
    stats: {cuerpo: 54, acidez: 92, tanino: 10, aromatico: 88},
    priceMxn: 790,
  },
  {
    id: 'naranja',
    index: '06 / 06',
    name: 'Ámbar de Pieles',
    labelLine1: 'ÁMBAR',
    labelLine2: 'Macerado en Ánfora',
    varietal: 'Moscatel macerado en ánfora',
    vintage: 'COSECHA 2024',
    abv: '12.5%',
    temp: '10–12 °C',
    altitude: '2,150 MSNM',
    lot: 'LOTE 042',
    stageBg: '#221912',
    ink: '#f4ede2',
    mutedInk: 'rgba(244, 237, 226, 0.72)',
    isDarkStage: true,
    glassDark: '#2e1908',
    glassMid: '#7d4614',
    glassHighlight: '#c97d2e',
    liquidBase: '#8c4c0e',
    liquidBright: '#cc7f29',
    foilBase: '#291f16',
    foilHighlight: '#6e563c',
    labelBg: '#f5eee1',
    labelInk: '#211810',
    labelAccent: '#965822',
    motif: 'citrus',
    notes:
      'Cáscara de naranja confitada, chabacano fresco, té negro suave y un final mineral salino muy persistente.',
    pairing: 'Cocina especiada, tacos de cochinita y quesos semicurados.',
    pairings: ['especiada', 'quesos', 'ceviche'],
    stats: {cuerpo: 64, acidez: 86, tanino: 48, aromatico: 94},
    priceMxn: 580,
  },
];

const DISH_OPTIONS = [
  {id: 'especiada', label: 'Cocina especiada'},
  {id: 'asado', label: 'Asado y brasas'},
  {id: 'ceviche', label: 'Ceviches y cítricos'},
  {id: 'mariscos', label: 'Mariscos frescos'},
  {id: 'quesos', label: 'Quesos maduros'},
  {id: 'brindis', label: 'Brindis'},
];

const TASTING_FLIGHTS = [
  {
    id: 'descubrimiento',
    name: 'Recorrido + 3 copas',
    detail: 'Viento Blanco, Solar Naranja y Bruma Tinto con pan artesanal.',
    pricePerGuest: 420,
  },
  {
    id: 'cava',
    name: 'Cata en cava · 5 copas',
    detail: 'Selección completa de añadas con tabla de quesos de la región.',
    pricePerGuest: 760,
  },
  {
    id: 'reserva',
    name: 'Mesa privada · 6 etiquetas',
    detail: 'Vertical con Gran Reserva y Espumoso Brut guiada por sommelier.',
    pricePerGuest: 1180,
  },
];

export function BodegaDemo() {
  const [selectedId, setSelectedId] = useState(WINES[0].id);
  const [spinNonce, setSpinNonce] = useState(0);
  const [angleDeg, setAngleDeg] = useState(0);
  const [dishId, setDishId] = useState('asado');
  const [flightId, setFlightId] = useState(TASTING_FLIGHTS[0].id);
  const [guests, setGuests] = useState(2);
  const [visitDate, setVisitDate] = useState('2027-01-16');

  const activeWine = useMemo(
    () => WINES.find(w => w.id === selectedId) ?? WINES[0],
    [selectedId],
  );

  const matchedWine = useMemo(
    () => WINES.find(w => w.pairings.includes(dishId)) ?? WINES[0],
    [dishId],
  );

  const activeFlight = useMemo(
    () => TASTING_FLIGHTS.find(f => f.id === flightId) ?? TASTING_FLIGHTS[0],
    [flightId],
  );

  const showingBack = angleDeg > 95 && angleDeg < 265;
  const tastingTotal = activeFlight.pricePerGuest * guests;

  function loadWineOnStage(id: string) {
    setSelectedId(id);
    document.getElementById('visor-360')?.scrollIntoView({behavior: 'smooth', block: 'start'});
  }

  const mailBooking = `mailto:fabianyaelramirez@gmail.com?subject=${encodeURIComponent(
    `Reserva de cata (demo Casa Bruma) — ${activeFlight.name}`,
  )}&body=${encodeURIComponent(
    `Hola, probé la demo interactiva de Casa Bruma.\nCata: ${activeFlight.name}\nPersonas: ${guests}\nFecha tentativa: ${visitDate}\nTotal estimado: ${formatMxn(tastingTotal)}`,
  )}`;

  return (
    <div
      className="bodega-page"
      style={{
        ['--stage-bg' as string]: activeWine.stageBg,
        ['--stage-ink' as string]: activeWine.ink,
        ['--stage-muted' as string]: activeWine.mutedInk,
      }}
    >
      {/* Full-screen color-drenched interactive packaging stage */}
      <section className="bodega-stage" id="visor-360">
        <header className="bodega-topbar">
          <a href="#visor-360" className="bodega-brand">
            CASA BRUMA
            <span className="bodega-brand-sub">vinos de altura</span>
          </a>
          <div className="bodega-topbar-right">
            <span className="bodega-counter">{activeWine.index}</span>
            <a href={portfolioHref()} className="bodega-back-link">
              ← Portafolio
            </a>
          </div>
        </header>

        <div className="bodega-stage-grid">
          <div className="bodega-left-col">
            <button
              type="button"
              className="bodega-spin-btn"
              onClick={() => setSpinNonce(n => n + 1)}
              aria-label="Girar la botella 180 grados para ver la contraetiqueta"
            >
              <span className="bodega-spin-circle" aria-hidden="true">
                ↻
              </span>
              <span className="bodega-spin-label">GÍRALA</span>
            </button>

            <p className="bodega-drag-hint">↔ Arrastra para girar</p>

            <div className="bodega-wine-copy">
              <p className="bodega-varietal">{activeWine.varietal}</p>
              <h1>{activeWine.name}</h1>
              <p className="bodega-wine-price">{formatMxn(activeWine.priceMxn)} · 750 ml</p>
            </div>
          </div>

          <div className="bodega-bottle-wrap">
            <BottleStage360
              wine={activeWine}
              spinNonce={spinNonce}
              onAngleChange={setAngleDeg}
            />
          </div>

          <div className="bodega-right-col">
            <div className="bodega-degree-badge" aria-live="polite">
              <span className="bodega-degree-num">{angleDeg}°</span>
              <span className="bodega-degree-face">
                {showingBack ? 'Contraetiqueta' : 'Frontal'}
              </span>
            </div>

            <div className="bodega-spec-mini">
              <div>
                <span>SERVICIO</span>
                <strong>{activeWine.temp}</strong>
              </div>
              <div>
                <span>ALTITUD</span>
                <strong>{activeWine.altitude}</strong>
              </div>
              <div>
                <span>LOTE</span>
                <strong>{activeWine.lot}</strong>
              </div>
            </div>
          </div>
        </div>

        <nav className="bodega-selector" aria-label="Elegir botella para girar">
          {WINES.map(w => (
            <button
              key={w.id}
              type="button"
              className={`bodega-pill${w.id === activeWine.id ? ' is-active' : ''}`}
              aria-pressed={w.id === activeWine.id}
              onClick={() => setSelectedId(w.id)}
            >
              <span
                className="bodega-swatch"
                style={{backgroundColor: w.labelAccent}}
                aria-hidden="true"
              />
              {w.name}
            </button>
          ))}
        </nav>
      </section>

      {/* Interactive Pairing Studio */}
      <section className="bodega-pairing" id="maridaje">
        <div className="demo-wrap">
          <div className="bodega-sec-head">
            <p className="bodega-eyebrow">SELECTOR DE MARIDAJE</p>
            <h2>¿Qué hay en la mesa?</h2>
            <p>Elige un platillo o momento para encontrar la botella y revisar su perfil.</p>
          </div>

          <div className="bodega-dish-pills" role="group" aria-label="Platillos y momentos">
            {DISH_OPTIONS.map(d => (
              <button
                key={d.id}
                type="button"
                className={`bodega-dish-btn${dishId === d.id ? ' is-active' : ''}`}
                aria-pressed={dishId === d.id}
                onClick={() => setDishId(d.id)}
              >
                {d.label}
              </button>
            ))}
          </div>

          <div className="bodega-match-card">
            <div className="bodega-match-info">
              <span
                className="bodega-match-tag"
                style={{backgroundColor: matchedWine.labelAccent, color: '#f7f2e8'}}
              >
                Recomendado · {matchedWine.index}
              </span>
              <h3>{matchedWine.name}</h3>
              <p className="bodega-match-varietal">{matchedWine.varietal}</p>
              <p className="bodega-match-notes">{matchedWine.notes}</p>
              <p className="bodega-match-pair">
                <strong>Armoniza con:</strong> {matchedWine.pairing}
              </p>
              <button
                type="button"
                className="bodega-stage-cta"
                onClick={() => loadWineOnStage(matchedWine.id)}
              >
                Subir botella al visor 360° ↑
              </button>
            </div>

            <div className="bodega-bars" aria-label="Perfil sensorial del vino">
              {(
                [
                  ['Cuerpo', matchedWine.stats.cuerpo],
                  ['Acidez', matchedWine.stats.acidez],
                  ['Tanino', matchedWine.stats.tanino],
                  ['Aromático', matchedWine.stats.aromatico],
                ] as const
              ).map(([label, val]) => (
                <div key={label} className="bodega-bar-row">
                  <div className="bodega-bar-head">
                    <span>{label}</span>
                    <span>{val}/100</span>
                  </div>
                  <div className="bodega-bar-track">
                    <div
                      className="bodega-bar-fill"
                      style={{
                        width: `${val}%`,
                        backgroundColor: matchedWine.labelAccent,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vineyard Editorial Strip */}
      <section className="bodega-gallery">
        <div className="demo-wrap">
          <div className="bodega-gallery-grid">
            <figure>
              <img
                src={demoAsset('bodega-vinedo.webp')}
                alt="Viñedos de altura al atardecer"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Parcelas sobre 2,000 msnm</figcaption>
            </figure>
            <figure>
              <img
                src={demoAsset('uvas-cosecha.webp')}
                alt="Cosecha manual de uvas"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Vendimia manual y levaduras nativas</figcaption>
            </figure>
            <figure>
              <img
                src={demoAsset('barrica-botella.webp')}
                alt="Botella reposando junto a barrica de roble"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Crianza paciente en cava</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Tasting Configurator */}
      <section className="bodega-cata" id="cata">
        <div className="demo-wrap bodega-cata-grid">
          <div>
            <p className="bodega-eyebrow">VISITAS Y CAVA</p>
            <h2>Configura tu cata en el viñedo.</h2>
            <p className="bodega-cata-lead">
              Ejemplo de reservación interactiva con cálculo inmediato según experiencia y número
              de asistentes.
            </p>
            <div className="bodega-flights">
              {TASTING_FLIGHTS.map(f => (
                <button
                  key={f.id}
                  type="button"
                  className={`bodega-flight-card${flightId === f.id ? ' is-active' : ''}`}
                  aria-pressed={flightId === f.id}
                  onClick={() => setFlightId(f.id)}
                >
                  <div>
                    <strong>{f.name}</strong>
                    <p>{f.detail}</p>
                  </div>
                  <span>{formatMxn(f.pricePerGuest)} c/u</span>
                </button>
              ))}
            </div>
          </div>

          <aside className="bodega-summary-card">
            <p className="bodega-eyebrow">RESUMEN DE RESERVA</p>
            <h3>{activeFlight.name}</h3>

            <div className="bodega-control-row">
              <span>Asistentes</span>
              <div className="bodega-stepper">
                <button
                  type="button"
                  aria-label="Reducir asistentes"
                  onClick={() => setGuests(g => Math.max(1, g - 1))}
                >
                  −
                </button>
                <strong>{guests}</strong>
                <button
                  type="button"
                  aria-label="Aumentar asistentes"
                  onClick={() => setGuests(g => Math.min(8, g + 1))}
                >
                  +
                </button>
              </div>
            </div>

            <div className="bodega-control-row">
              <label htmlFor="bodega-date">Fecha tentativa</label>
              <input
                id="bodega-date"
                type="date"
                value={visitDate}
                onChange={e => setVisitDate(e.target.value)}
              />
            </div>

            <div className="bodega-total-row">
              <span>Total estimado</span>
              <strong>{formatMxn(tastingTotal)}</strong>
            </div>

            <a className="bodega-book-btn" href={mailBooking}>
              Solicitar reserva por correo ↗
            </a>
            <p className="bodega-disclaimer">
              Demo conceptual interactiva creada por Fabián Ramírez.
            </p>
          </aside>
        </div>
      </section>

      <footer className="bodega-footer">
        <div className="demo-wrap bodega-footer-inner">
          <span>CASA BRUMA · Muestra conceptual de bodega de vinos</span>
          <a href={portfolioHref()}>Volver a fyramirez.dev ↗</a>
        </div>
      </footer>
    </div>
  );
}
