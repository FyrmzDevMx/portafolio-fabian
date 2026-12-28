import {useMemo, useRef, useState, type FormEvent} from 'react';
import {formatMxn, portfolioHref} from './utils';

type TabId = 'resumen' | 'folios' | 'diario' | 'corte';
type PeriodId = 'mes' | 'semana' | 'hoy';
type PaymentMethod = 'Terminal TPV' | 'Transferencia SPEI' | 'Efectivo' | 'Liquidación OTA';

interface ChargeItem {
  id: string;
  concept: string;
  category: 'Hospedaje' | 'Alimentos' | 'Servicios';
  amount: number; // subtotal before tax
}

interface RoomFolio {
  id: string;
  room: string;
  guest: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  nightlyRate: number;
  channel: 'Directo' | 'Booking' | 'Expedia' | 'Corporativo';
  status: 'abierto' | 'liquidado';
  charges: ChargeItem[];
}

interface LedgerEntry {
  id: string;
  date: string;
  type: 'ingreso' | 'egreso';
  accountCode: string;
  accountName: string;
  concept: string;
  method: PaymentMethod;
  amount: number; // gross total incl. IVA/ISH where applicable
  hasCfdi: boolean;
  appliesIsh?: boolean;
  scope: PeriodId[];
}

const ACCOUNTS = [
  {code: '401-01', name: 'Hospedaje', type: 'ingreso' as const, ish: true},
  {code: '402-01', name: 'Restaurante y Room Service', type: 'ingreso' as const, ish: false},
  {code: '403-01', name: 'Servicios adicionales', type: 'ingreso' as const, ish: false},
  {code: '501-01', name: 'Nómina y operación', type: 'egreso' as const, ish: false},
  {code: '502-01', name: 'Lavandería e insumos', type: 'egreso' as const, ish: false},
  {code: '503-01', name: 'Comisiones OTA', type: 'egreso' as const, ish: false},
  {code: '601-01', name: 'Mantenimiento y servicios', type: 'egreso' as const, ish: false},
];

const INITIAL_FOLIOS: RoomFolio[] = [
  {
    id: 'FOL-102',
    room: 'Hab. 102',
    guest: 'Sofía Méndez',
    checkIn: '2026-12-26',
    checkOut: '2026-12-29',
    nights: 3,
    nightlyRate: 2100,
    channel: 'Directo',
    status: 'abierto',
    charges: [
      {id: 'c1', concept: 'Desayuno en patio (×2)', category: 'Alimentos', amount: 460},
      {id: 'c2', concept: 'Minibar artesanal', category: 'Alimentos', amount: 185},
    ],
  },
  {
    id: 'FOL-105',
    room: 'Hab. 105',
    guest: 'Carlos Ruiz',
    checkIn: '2026-12-27',
    checkOut: '2026-12-29',
    nights: 2,
    nightlyRate: 1950,
    channel: 'Booking',
    status: 'abierto',
    charges: [
      {id: 'c3', concept: 'Servicio de lavandería', category: 'Servicios', amount: 220},
    ],
  },
  {
    id: 'FOL-201',
    room: 'Suite 201',
    guest: 'Elena Vargas',
    checkIn: '2026-12-25',
    checkOut: '2026-12-29',
    nights: 4,
    nightlyRate: 3200,
    channel: 'Directo',
    status: 'abierto',
    charges: [
      {id: 'c4', concept: 'Cena maridaje terraza', category: 'Alimentos', amount: 1380},
      {id: 'c5', concept: 'Traslado aeropuerto', category: 'Servicios', amount: 750},
    ],
  },
  {
    id: 'FOL-204',
    room: 'Hab. 204',
    guest: 'Marco Silva',
    checkIn: '2026-12-27',
    checkOut: '2026-12-28',
    nights: 1,
    nightlyRate: 2100,
    channel: 'Expedia',
    status: 'liquidado',
    charges: [],
  },
  {
    id: 'FOL-301',
    room: 'Suite 301',
    guest: 'Corporativo Norte S.A.',
    checkIn: '2026-12-23',
    checkOut: '2026-12-28',
    nights: 5,
    nightlyRate: 3650,
    channel: 'Corporativo',
    status: 'abierto',
    charges: [
      {id: 'c6', concept: 'Sala de juntas (medio día)', category: 'Servicios', amount: 1400},
      {id: 'c7', concept: 'Coffee break ejecutivo', category: 'Alimentos', amount: 640},
    ],
  },
];

const INITIAL_LEDGER: LedgerEntry[] = [
  {
    id: 'POL-2026-041',
    date: '2026-12-28',
    type: 'ingreso',
    accountCode: '401-01',
    accountName: 'Hospedaje',
    concept: 'Check-out Hab. 204 · Marco Silva (FOL-204)',
    method: 'Liquidación OTA',
    amount: 2499,
    hasCfdi: true,
    appliesIsh: true,
    scope: ['mes', 'semana', 'hoy'],
  },
  {
    id: 'POL-2026-040',
    date: '2026-12-28',
    type: 'ingreso',
    accountCode: '402-01',
    accountName: 'Restaurante y Room Service',
    concept: 'Consumos matutinos en patio (6 comandas)',
    method: 'Terminal TPV',
    amount: 3480,
    hasCfdi: true,
    scope: ['mes', 'semana', 'hoy'],
  },
  {
    id: 'POL-2026-039',
    date: '2026-12-28',
    type: 'egreso',
    accountCode: '502-01',
    accountName: 'Lavandería e insumos',
    concept: 'Compra insumos blancos y amenidades — Proveedor Sur',
    method: 'Efectivo',
    amount: 1420,
    hasCfdi: true,
    scope: ['mes', 'semana', 'hoy'],
  },
  {
    id: 'POL-2026-038',
    date: '2026-12-28',
    type: 'ingreso',
    accountCode: '401-01',
    accountName: 'Hospedaje',
    concept: 'Anticipo reservación Hab. 108 · Laura Paredes',
    method: 'Efectivo',
    amount: 2800,
    hasCfdi: false,
    appliesIsh: true,
    scope: ['mes', 'semana', 'hoy'],
  },
  {
    id: 'POL-2026-037',
    date: '2026-12-26',
    type: 'ingreso',
    accountCode: '401-01',
    accountName: 'Hospedaje',
    concept: 'Liquidación semanal Booking (4 estancias)',
    method: 'Liquidación OTA',
    amount: 28400,
    hasCfdi: true,
    appliesIsh: true,
    scope: ['mes', 'semana'],
  },
  {
    id: 'POL-2026-036',
    date: '2026-12-26',
    type: 'egreso',
    accountCode: '503-01',
    accountName: 'Comisiones OTA',
    concept: 'Comisión Booking.com 15% (corte semanal)',
    method: 'Liquidación OTA',
    amount: 4260,
    hasCfdi: true,
    scope: ['mes', 'semana'],
  },
  {
    id: 'POL-2026-035',
    date: '2026-12-24',
    type: 'ingreso',
    accountCode: '401-01',
    accountName: 'Hospedaje',
    concept: 'Convenio empresarial — Grupo Arquitectónico MX',
    method: 'Transferencia SPEI',
    amount: 34200,
    hasCfdi: true,
    appliesIsh: true,
    scope: ['mes', 'semana'],
  },
  {
    id: 'POL-2026-034',
    date: '2026-12-22',
    type: 'egreso',
    accountCode: '501-01',
    accountName: 'Nómina y operación',
    concept: 'Nómina quincenal recepción y camaristas',
    method: 'Transferencia SPEI',
    amount: 26800,
    hasCfdi: true,
    scope: ['mes'],
  },
  {
    id: 'POL-2026-033',
    date: '2026-12-19',
    type: 'ingreso',
    accountCode: '402-01',
    accountName: 'Restaurante y Room Service',
    concept: 'Evento privado terraza — 18 asistentes',
    method: 'Transferencia SPEI',
    amount: 19600,
    hasCfdi: true,
    scope: ['mes'],
  },
  {
    id: 'POL-2026-032',
    date: '2026-12-16',
    type: 'egreso',
    accountCode: '601-01',
    accountName: 'Mantenimiento y servicios',
    concept: 'Recibo energía eléctrica CFE y gas estacionario',
    method: 'Transferencia SPEI',
    amount: 11350,
    hasCfdi: true,
    scope: ['mes'],
  },
  {
    id: 'POL-2026-031',
    date: '2026-12-14',
    type: 'ingreso',
    accountCode: '401-01',
    accountName: 'Hospedaje',
    concept: 'Estancias directas puente diciembre',
    method: 'Terminal TPV',
    amount: 42900,
    hasCfdi: true,
    appliesIsh: true,
    scope: ['mes'],
  },
  {
    id: 'POL-2026-030',
    date: '2026-12-11',
    type: 'egreso',
    accountCode: '502-01',
    accountName: 'Lavandería e insumos',
    concept: 'Lavandería externa de lencería (lote 12)',
    method: 'Efectivo',
    amount: 3150,
    hasCfdi: false,
    scope: ['mes'],
  },
];

const OPENING_CASH_FUND = 2500;

function calcFolioTotals(folio: RoomFolio) {
  const lodgingSub = folio.nights * folio.nightlyRate;
  const extrasSub = folio.charges.reduce((sum, c) => sum + c.amount, 0);
  const subtotal = lodgingSub + extrasSub;
  const iva = Math.round(subtotal * 0.16);
  const ish = Math.round(lodgingSub * 0.03);
  return {
    lodgingSub,
    extrasSub,
    subtotal,
    iva,
    ish,
    total: subtotal + iva + ish,
  };
}

function escapeCsvCell(value: string | number): string {
  const s = String(value);
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function HotelDemo() {
  const [tab, setTab] = useState<TabId>('resumen');
  const [period, setPeriod] = useState<PeriodId>('mes');
  const [folios, setFolios] = useState<RoomFolio[]>(INITIAL_FOLIOS);
  const [selectedFolioId, setSelectedFolioId] = useState<string>(INITIAL_FOLIOS[0].id);
  const [ledger, setLedger] = useState<LedgerEntry[]>(INITIAL_LEDGER);
  const [reconciled, setReconciled] = useState<Record<PaymentMethod, boolean>>({
    'Terminal TPV': true,
    'Transferencia SPEI': true,
    Efectivo: false,
    'Liquidación OTA': false,
  });

  // Folio quick-charge & settlement controls
  const [customChargeConcept, setCustomChargeConcept] = useState('');
  const [customChargeAmount, setCustomChargeAmount] = useState('');
  const [settleMethod, setSettleMethod] = useState<PaymentMethod>('Terminal TPV');
  const [settleCfdi, setSettleCfdi] = useState(true);
  const [toast, setToast] = useState('');

  // Ledger filters
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'todos' | 'ingreso' | 'egreso'>('todos');
  const [cfdiFilter, setCfdiFilter] = useState<'todos' | 'timbrado' | 'pendiente'>('todos');

  // New movement modal
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [entryType, setEntryType] = useState<'ingreso' | 'egreso'>('ingreso');
  const [entryAccount, setEntryAccount] = useState('401-01');
  const [entryConcept, setEntryConcept] = useState('');
  const [entryAmount, setEntryAmount] = useState('');
  const [entryMethod, setEntryMethod] = useState<PaymentMethod>('Terminal TPV');
  const [entryCfdi, setEntryCfdi] = useState(true);
  const [entryIsh, setEntryIsh] = useState(true);

  // Shift cash count
  const [countedCashInput, setCountedCashInput] = useState('730');

  function showToast(msg: string) {
    setToast(msg);
    window.setTimeout(() => setToast(''), 3200);
  }

  const periodEntries = useMemo(
    () => ledger.filter(e => e.scope.includes(period)),
    [ledger, period],
  );

  const metrics = useMemo(() => {
    let income = 0;
    let expense = 0;
    let lodgingGross = 0;
    let ivaCollected = 0;
    let ivaCreditable = 0;
    let cashIn = 0;
    let cashOut = 0;

    for (const e of periodEntries) {
      if (e.type === 'ingreso') {
        income += e.amount;
        if (e.appliesIsh) {
          lodgingGross += e.amount;
          ivaCollected += (e.amount / 1.19) * 0.16;
        } else {
          ivaCollected += (e.amount / 1.16) * 0.16;
        }
        if (e.method === 'Efectivo') cashIn += e.amount;
      } else {
        expense += e.amount;
        if (e.hasCfdi && e.accountCode !== '501-01') {
          ivaCreditable += (e.amount / 1.16) * 0.16;
        }
        if (e.method === 'Efectivo') cashOut += e.amount;
      }
    }

    const ishPayable = Math.round((lodgingGross / 1.19) * 0.03);
    const ivaNet = Math.max(0, Math.round(ivaCollected - ivaCreditable));
    const profit = income - expense;
    const margin = income > 0 ? Math.round((profit / income) * 100) : 0;
    const expectedCash = OPENING_CASH_FUND + cashIn - cashOut;

    return {
      income,
      expense,
      profit,
      margin,
      lodgingBase: Math.round(lodgingGross / 1.19),
      ivaCollected: Math.round(ivaCollected),
      ivaCreditable: Math.round(ivaCreditable),
      ivaNet,
      ishPayable,
      totalTaxes: ivaNet + ishPayable,
      cashIn,
      cashOut,
      expectedCash,
    };
  }, [periodEntries]);

  const categoryBreakdown = useMemo(() => {
    const map = new Map<string, {code: string; name: string; type: 'ingreso' | 'egreso'; total: number}>();
    for (const e of periodEntries) {
      const prev = map.get(e.accountCode);
      if (prev) prev.total += e.amount;
      else map.set(e.accountCode, {code: e.accountCode, name: e.accountName, type: e.type, total: e.amount});
    }
    const items = Array.from(map.values()).sort((a, b) => b.total - a.total);
    const maxVal = Math.max(1, ...items.map(i => i.total));
    return {items, maxVal};
  }, [periodEntries]);

  const channelSummary = useMemo(() => {
    const methods: PaymentMethod[] = [
      'Terminal TPV',
      'Transferencia SPEI',
      'Efectivo',
      'Liquidación OTA',
    ];
    return methods.map(method => {
      const rows = periodEntries.filter(e => e.method === method);
      const net = rows.reduce((s, r) => s + (r.type === 'ingreso' ? r.amount : -r.amount), 0);
      return {method, count: rows.length, net};
    });
  }, [periodEntries]);

  const filteredLedger = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return periodEntries.filter(e => {
      if (typeFilter !== 'todos' && e.type !== typeFilter) return false;
      if (cfdiFilter === 'timbrado' && !e.hasCfdi) return false;
      if (cfdiFilter === 'pendiente' && e.hasCfdi) return false;
      if (q) {
        const hay = `${e.id} ${e.concept} ${e.accountCode} ${e.accountName} ${e.method}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [periodEntries, searchQuery, typeFilter, cfdiFilter]);

  const selectedFolio = useMemo(
    () => folios.find(f => f.id === selectedFolioId) ?? folios[0],
    [folios, selectedFolioId],
  );
  const selectedTotals = calcFolioTotals(selectedFolio);
  const openFoliosCount = folios.filter(f => f.status === 'abierto').length;

  const countedCash = Number.parseFloat(countedCashInput) || 0;
  const cashDiff = countedCash - metrics.expectedCash;

  function addChargeToFolio(concept: string, amount: number, category: ChargeItem['category'] = 'Servicios') {
    if (selectedFolio.status === 'liquidado' || !concept.trim() || amount <= 0) return;
    setFolios(prev =>
      prev.map(f =>
        f.id === selectedFolio.id
          ? {
              ...f,
              charges: [
                ...f.charges,
                {id: `chg-${Date.now()}-${Math.random()}`, concept: concept.trim(), category, amount},
              ],
            }
          : f,
      ),
    );
    showToast(`Cargo agregado a ${selectedFolio.room}: ${concept.trim()}`);
  }

  function handleCustomCharge(e: FormEvent) {
    e.preventDefault();
    const amt = Number.parseFloat(customChargeAmount);
    if (!customChargeConcept.trim() || !Number.isFinite(amt) || amt <= 0) return;
    addChargeToFolio(customChargeConcept, Math.round(amt), 'Servicios');
    setCustomChargeConcept('');
    setCustomChargeAmount('');
  }

  function settleSelectedFolio() {
    if (selectedFolio.status === 'liquidado') return;
    const totals = calcFolioTotals(selectedFolio);
    const nextNum = 42 + ledger.length - INITIAL_LEDGER.length;
    const newPolicy: LedgerEntry = {
      id: `POL-2026-0${nextNum}`,
      date: '2026-12-28',
      type: 'ingreso',
      accountCode: '401-01',
      accountName: 'Hospedaje',
      concept: `Check-out ${selectedFolio.room} · ${selectedFolio.guest} (${selectedFolio.id})`,
      method: settleMethod,
      amount: totals.total,
      hasCfdi: settleCfdi,
      appliesIsh: true,
      scope: ['mes', 'semana', 'hoy'],
    };

    setFolios(prev =>
      prev.map(f => (f.id === selectedFolio.id ? {...f, status: 'liquidado'} : f)),
    );
    setLedger(prev => [newPolicy, ...prev]);
    showToast(`${selectedFolio.room} liquidada — póliza ${newPolicy.id} generada`);
  }

  function toggleStampCfdi(entryId: string) {
    setLedger(prev => prev.map(e => (e.id === entryId ? {...e, hasCfdi: true} : e)));
    showToast(`CFDI 4.0 timbrado para ${entryId}`);
  }

  function openNewEntryDialog() {
    setEntryType('ingreso');
    setEntryAccount('401-01');
    setEntryConcept('');
    setEntryAmount('');
    setEntryMethod('Terminal TPV');
    setEntryCfdi(true);
    setEntryIsh(true);
    dialogRef.current?.showModal();
  }

  function handleAddLedgerEntry(e: FormEvent) {
    e.preventDefault();
    const amt = Number.parseFloat(entryAmount);
    if (!entryConcept.trim() || !Number.isFinite(amt) || amt <= 0) return;
    const acct = ACCOUNTS.find(a => a.code === entryAccount) ?? ACCOUNTS[0];
    const nextNum = 42 + ledger.length - INITIAL_LEDGER.length;
    const created: LedgerEntry = {
      id: `POL-2026-0${nextNum}`,
      date: '2026-12-28',
      type: entryType,
      accountCode: acct.code,
      accountName: acct.name,
      concept: entryConcept.trim(),
      method: entryMethod,
      amount: Math.round(amt),
      hasCfdi: entryCfdi,
      appliesIsh: entryType === 'ingreso' && entryIsh,
      scope: ['mes', 'semana', 'hoy'],
    };
    setLedger(prev => [created, ...prev]);
    dialogRef.current?.close();
    showToast(`Póliza ${created.id} registrada en el libro diario`);
  }

  function exportCsv() {
    const header = ['Póliza', 'Fecha', 'Tipo', 'Cuenta', 'Concepto', 'Método', 'CFDI', 'Importe MXN'];
    const rows = periodEntries.map(e => [
      e.id,
      e.date,
      e.type === 'ingreso' ? 'Ingreso' : 'Egreso',
      `${e.accountCode} ${e.accountName}`,
      e.concept,
      e.method,
      e.hasCfdi ? 'Timbrado' : 'Pendiente',
      e.type === 'ingreso' ? e.amount : -e.amount,
    ]);
    const csv = '\uFEFF' + [header, ...rows].map(r => r.map(escapeCsvCell).join(',')).join('\n');
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lumbre-contable-${period}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Archivo CSV descargado');
  }

  const availableAccounts = ACCOUNTS.filter(a => a.type === entryType);

  return (
    <div className="acct-page">
      <header className="acct-header">
        <div className="acct-wrap acct-header-inner">
          <div className="acct-brand-group">
            <span className="acct-logo-mark" aria-hidden="true">
              LC
            </span>
            <div>
              <strong className="acct-brand">Lumbre Contable</strong>
              <span className="acct-property">Hotel Patio Sur · 24 habitaciones</span>
            </div>
          </div>

          <div className="acct-toolbar">
            <label className="acct-period-label" htmlFor="acct-period">
              <span className="sr-only">Periodo contable</span>
              <select
                id="acct-period"
                value={period}
                onChange={e => setPeriod(e.target.value as PeriodId)}
              >
                <option value="mes">Diciembre 2026</option>
                <option value="semana">Semana actual</option>
                <option value="hoy">Corte de hoy</option>
              </select>
            </label>
            <button type="button" className="acct-btn-secondary" onClick={exportCsv}>
              Exportar CSV ↓
            </button>
            <button type="button" className="acct-btn-primary" onClick={openNewEntryDialog}>
              + Registrar movimiento
            </button>
            <a href={portfolioHref()} className="acct-back-link">
              ← Portafolio
            </a>
          </div>
        </div>

        <div className="acct-wrap">
          <nav className="acct-tabs" role="tablist" aria-label="Módulos contables">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'resumen'}
              className={tab === 'resumen' ? 'is-active' : ''}
              onClick={() => setTab('resumen')}
            >
              Resumen y flujo
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'folios'}
              className={tab === 'folios' ? 'is-active' : ''}
              onClick={() => setTab('folios')}
            >
              Folios de habitaciones
              <span className="acct-tab-count">{openFoliosCount}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'diario'}
              className={tab === 'diario' ? 'is-active' : ''}
              onClick={() => setTab('diario')}
            >
              Libro diario y pólizas
              <span className="acct-tab-count">{periodEntries.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'corte'}
              className={tab === 'corte' ? 'is-active' : ''}
              onClick={() => setTab('corte')}
            >
              Corte de caja e impuestos
            </button>
          </nav>
        </div>
      </header>

      <main className="acct-wrap acct-main">
        {toast && (
          <div className="acct-toast" role="status" aria-live="polite">
            {toast}
          </div>
        )}

        {/* TAB 1: RESUMEN Y FLUJO */}
        {tab === 'resumen' && (
          <div className="acct-stack">
            <section className="acct-kpi-grid" aria-label="Indicadores financieros">
              <article className="acct-kpi-card">
                <p className="acct-kpi-label">Ingresos brutos</p>
                <strong className="acct-kpi-value is-income">{formatMxn(metrics.income)}</strong>
                <p className="acct-kpi-sub">
                  Base hospedaje: {formatMxn(metrics.lodgingBase)}
                </p>
              </article>

              <article className="acct-kpi-card">
                <p className="acct-kpi-label">Egresos operativos</p>
                <strong className="acct-kpi-value is-expense">{formatMxn(metrics.expense)}</strong>
                <p className="acct-kpi-sub">
                  Nómina, insumos, comisiones y mantenimiento
                </p>
              </article>

              <article className="acct-kpi-card">
                <p className="acct-kpi-label">Utilidad operativa</p>
                <strong className={`acct-kpi-value${metrics.profit >= 0 ? ' is-income' : ' is-expense'}`}>
                  {formatMxn(metrics.profit)}
                </strong>
                <p className="acct-kpi-sub">Margen operativo: {metrics.margin}%</p>
              </article>

              <article className="acct-kpi-card">
                <p className="acct-kpi-label">Impuestos estimados</p>
                <strong className="acct-kpi-value">{formatMxn(metrics.totalTaxes)}</strong>
                <p className="acct-kpi-sub">
                  IVA neto {formatMxn(metrics.ivaNet)} · ISH 3% {formatMxn(metrics.ishPayable)}
                </p>
              </article>
            </section>

            <section className="acct-two-col">
              <article className="acct-card">
                <div className="acct-card-head">
                  <h2>Desglose por cuenta contable</h2>
                  <span className="acct-mono-muted">MXN</span>
                </div>
                <div className="acct-bars">
                  {categoryBreakdown.items.map(item => (
                    <div key={item.code} className="acct-bar-row">
                      <div className="acct-bar-label">
                        <span>
                          <code className="acct-code">{item.code}</code> {item.name}
                        </span>
                        <strong className={item.type === 'ingreso' ? 'is-income' : 'is-expense'}>
                          {item.type === 'ingreso' ? '+' : '−'}
                          {formatMxn(item.total)}
                        </strong>
                      </div>
                      <div className="acct-bar-track">
                        <div
                          className={`acct-bar-fill ${item.type === 'ingreso' ? 'is-income' : 'is-expense'}`}
                          style={{width: `${Math.round((item.total / categoryBreakdown.maxVal) * 100)}%`}}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <article className="acct-card">
                <div className="acct-card-head">
                  <h2>Conciliación por canal</h2>
                  <span className="acct-mono-muted">clic para marcar</span>
                </div>
                <ul className="acct-channel-list">
                  {channelSummary.map(ch => {
                    const isDone = reconciled[ch.method];
                    return (
                      <li key={ch.method} className="acct-channel-row">
                        <div>
                          <strong>{ch.method}</strong>
                          <p>{ch.count} movimientos en el periodo</p>
                        </div>
                        <div className="acct-channel-right">
                          <span className="acct-mono-strong">{formatMxn(ch.net)}</span>
                          <button
                            type="button"
                            className={`acct-badge-btn${isDone ? ' is-ok' : ' is-warn'}`}
                            aria-pressed={isDone}
                            onClick={() =>
                              setReconciled(prev => ({...prev, [ch.method]: !prev[ch.method]}))
                            }
                          >
                            {isDone ? 'Conciliado' : 'Pendiente'}
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </article>
            </section>
          </div>
        )}

        {/* TAB 2: FOLIOS DE HABITACIONES */}
        {tab === 'folios' && (
          <div className="acct-folios-grid">
            <article className="acct-card">
              <div className="acct-card-head">
                <h2>Habitaciones activas</h2>
                <span className="acct-mono-muted">{openFoliosCount} abiertos</span>
              </div>
              <div className="acct-folio-list">
                {folios.map(f => {
                  const totals = calcFolioTotals(f);
                  return (
                    <button
                      key={f.id}
                      type="button"
                      className={`acct-folio-item${f.id === selectedFolio.id ? ' is-active' : ''}`}
                      aria-pressed={f.id === selectedFolio.id}
                      onClick={() => setSelectedFolioId(f.id)}
                    >
                      <div>
                        <span className="acct-code">{f.id}</span>
                        <strong>
                          {f.room} · {f.guest}
                        </strong>
                        <p>
                          {f.nights} {f.nights === 1 ? 'noche' : 'noches'} · Canal {f.channel}
                        </p>
                      </div>
                      <div className="acct-folio-item-right">
                        <span className="acct-mono-strong">{formatMxn(totals.total)}</span>
                        <span
                          className={`acct-pill ${f.status === 'liquidado' ? 'is-ok' : 'is-warn'}`}
                        >
                          {f.status === 'liquidado' ? 'Liquidado' : 'Abierto'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </article>

            <aside className="acct-card acct-inspector">
              <div className="acct-card-head">
                <div>
                  <p className="acct-mono-muted">
                    {selectedFolio.id} · {selectedFolio.checkIn} → {selectedFolio.checkOut}
                  </p>
                  <h2>
                    {selectedFolio.room} · {selectedFolio.guest}
                  </h2>
                </div>
                <span
                  className={`acct-pill ${selectedFolio.status === 'liquidado' ? 'is-ok' : 'is-warn'}`}
                >
                  {selectedFolio.status === 'liquidado' ? 'Liquidado' : 'Abierto'}
                </span>
              </div>

              <div className="acct-folio-lines">
                <div className="acct-folio-line">
                  <span>
                    Hospedaje ({selectedFolio.nights} × {formatMxn(selectedFolio.nightlyRate)})
                  </span>
                  <strong className="acct-mono">{formatMxn(selectedTotals.lodgingSub)}</strong>
                </div>
                {selectedFolio.charges.map(c => (
                  <div key={c.id} className="acct-folio-line">
                    <span>
                      {c.concept} <small>({c.category})</small>
                    </span>
                    <strong className="acct-mono">{formatMxn(c.amount)}</strong>
                  </div>
                ))}
              </div>

              <dl className="acct-tax-summary">
                <div>
                  <dt>Subtotal</dt>
                  <dd>{formatMxn(selectedTotals.subtotal)}</dd>
                </div>
                <div>
                  <dt>IVA trasladado (16%)</dt>
                  <dd>{formatMxn(selectedTotals.iva)}</dd>
                </div>
                <div>
                  <dt>ISH hospedaje (3% s/noches)</dt>
                  <dd>{formatMxn(selectedTotals.ish)}</dd>
                </div>
                <div className="acct-tax-total">
                  <dt>Total del folio</dt>
                  <dd>{formatMxn(selectedTotals.total)}</dd>
                </div>
              </dl>

              {selectedFolio.status === 'abierto' ? (
                <div className="acct-folio-actions">
                  <div className="acct-quick-charges">
                    <p className="acct-mini-label">Agregar cargo rápido</p>
                    <div>
                      <button
                        type="button"
                        onClick={() => addChargeToFolio('Room service', 280, 'Alimentos')}
                      >
                        + Room service $280
                      </button>
                      <button
                        type="button"
                        onClick={() => addChargeToFolio('Lavandería', 190, 'Servicios')}
                      >
                        + Lavandería $190
                      </button>
                      <button
                        type="button"
                        onClick={() => addChargeToFolio('Minibar', 140, 'Alimentos')}
                      >
                        + Minibar $140
                      </button>
                    </div>
                  </div>

                  <form className="acct-custom-charge" onSubmit={handleCustomCharge}>
                    <input
                      type="text"
                      placeholder="Otro cargo (ej. Estacionamiento)"
                      value={customChargeConcept}
                      onChange={e => setCustomChargeConcept(e.target.value)}
                    />
                    <input
                      type="number"
                      min="1"
                      step="1"
                      placeholder="$ MXN"
                      value={customChargeAmount}
                      onChange={e => setCustomChargeAmount(e.target.value)}
                    />
                    <button type="submit" className="acct-btn-secondary">
                      Añadir
                    </button>
                  </form>

                  <div className="acct-settle-box">
                    <label>
                      <span>Método de cobro</span>
                      <select
                        value={settleMethod}
                        onChange={e => setSettleMethod(e.target.value as PaymentMethod)}
                      >
                        <option value="Terminal TPV">Terminal TPV</option>
                        <option value="Transferencia SPEI">Transferencia SPEI</option>
                        <option value="Efectivo">Efectivo</option>
                        <option value="Liquidación OTA">Liquidación OTA</option>
                      </select>
                    </label>
                    <label className="acct-check">
                      <input
                        type="checkbox"
                        checked={settleCfdi}
                        onChange={e => setSettleCfdi(e.target.checked)}
                      />
                      <span>Timbrar CFDI 4.0 al liquidar</span>
                    </label>
                    <button
                      type="button"
                      className="acct-btn-primary acct-btn-full"
                      onClick={settleSelectedFolio}
                    >
                      Liquidar habitación y generar póliza
                    </button>
                  </div>
                </div>
              ) : (
                <p className="acct-settled-note">
                  Este folio ya fue liquidado y registrado en el Libro Diario.
                </p>
              )}
            </aside>
          </div>
        )}

        {/* TAB 3: LIBRO DIARIO Y PÓLIZAS */}
        {tab === 'diario' && (
          <article className="acct-card">
            <div className="acct-card-head">
              <h2 id="ledger-caption">Libro diario y pólizas</h2>
              <span className="acct-mono-muted">{filteredLedger.length} registros</span>
            </div>

            <search>
              <div className="acct-filters">
                <input
                  type="search"
                  placeholder="Buscar por póliza, concepto o cuenta…"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  aria-label="Buscar en libro diario"
                />
                <select
                  value={typeFilter}
                  onChange={e => setTypeFilter(e.target.value as 'todos' | 'ingreso' | 'egreso')}
                  aria-label="Filtrar por tipo de movimiento"
                >
                  <option value="todos">Todos los tipos</option>
                  <option value="ingreso">Solo ingresos</option>
                  <option value="egreso">Solo egresos</option>
                </select>
                <select
                  value={cfdiFilter}
                  onChange={e =>
                    setCfdiFilter(e.target.value as 'todos' | 'timbrado' | 'pendiente')
                  }
                  aria-label="Filtrar por estado CFDI"
                >
                  <option value="todos">Todo CFDI</option>
                  <option value="timbrado">CFDI Timbrado</option>
                  <option value="pendiente">Pendiente CFDI</option>
                </select>
              </div>
            </search>

            <div
              tabIndex={0}
              role="region"
              aria-labelledby="ledger-caption"
              className="acct-table-wrap"
            >
              <table className="acct-table">
                <thead>
                  <tr>
                    <th>Póliza</th>
                    <th>Fecha</th>
                    <th>Cuenta contable</th>
                    <th>Concepto</th>
                    <th>Método</th>
                    <th>CFDI</th>
                    <th className="is-num">Importe</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLedger.map(e => (
                    <tr key={e.id}>
                      <th>
                        <span className="acct-code">{e.id}</span>
                      </th>
                      <td>{e.date}</td>
                      <td>
                        <span className="acct-code">{e.accountCode}</span> {e.accountName}
                      </td>
                      <td>{e.concept}</td>
                      <td>{e.method}</td>
                      <td>
                        {e.hasCfdi ? (
                          <span className="acct-pill is-ok">Timbrado</span>
                        ) : (
                          <button
                            type="button"
                            className="acct-badge-btn is-warn"
                            onClick={() => toggleStampCfdi(e.id)}
                          >
                            Timbrar ahora
                          </button>
                        )}
                      </td>
                      <td
                        className={`is-num acct-mono-strong ${e.type === 'ingreso' ? 'is-income' : 'is-expense'}`}
                      >
                        {e.type === 'ingreso' ? '+' : '−'}
                        {formatMxn(e.amount)}
                      </td>
                    </tr>
                  ))}
                  {filteredLedger.length === 0 && (
                    <tr>
                      <td colSpan={7} className="acct-empty">
                        No hay movimientos que coincidan con los filtros.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </article>
        )}

        {/* TAB 4: CORTE DE CAJA E IMPUESTOS */}
        {tab === 'corte' && (
          <div className="acct-two-col">
            <article className="acct-card">
              <div className="acct-card-head">
                <h2>Cédula fiscal estimada (México)</h2>
                <span className="acct-mono-muted">IVA 16% · ISH 3%</span>
              </div>
              <dl className="acct-tax-summary">
                <div>
                  <dt>Base gravable de hospedaje</dt>
                  <dd>{formatMxn(metrics.lodgingBase)}</dd>
                </div>
                <div>
                  <dt>ISH estatal por enterar (3%)</dt>
                  <dd>{formatMxn(metrics.ishPayable)}</dd>
                </div>
                <div>
                  <dt>IVA trasladado / cobrado (16%)</dt>
                  <dd>{formatMxn(metrics.ivaCollected)}</dd>
                </div>
                <div>
                  <dt>IVA acreditable en gastos con CFDI</dt>
                  <dd>−{formatMxn(metrics.ivaCreditable)}</dd>
                </div>
                <div className="acct-tax-total">
                  <dt>IVA neto estimado por pagar</dt>
                  <dd>{formatMxn(metrics.ivaNet)}</dd>
                </div>
              </dl>
              <p className="acct-note">
                Cálculo ilustrativo para demostración operativa; el cierre fiscal definitivo debe
                validarse con tu contador.
              </p>
            </article>

            <article className="acct-card">
              <div className="acct-card-head">
                <h2>Arqueo de efectivo en recepción</h2>
                <span className="acct-mono-muted">Turno activo</span>
              </div>
              <dl className="acct-tax-summary">
                <div>
                  <dt>Fondo inicial de caja</dt>
                  <dd>{formatMxn(OPENING_CASH_FUND)}</dd>
                </div>
                <div>
                  <dt>Entradas en efectivo</dt>
                  <dd className="is-income">+{formatMxn(metrics.cashIn)}</dd>
                </div>
                <div>
                  <dt>Salidas / gastos en efectivo</dt>
                  <dd className="is-expense">−{formatMxn(metrics.cashOut)}</dd>
                </div>
                <div className="acct-tax-total">
                  <dt>Efectivo esperado en caja</dt>
                  <dd>{formatMxn(metrics.expectedCash)}</dd>
                </div>
              </dl>

              <div className="acct-cash-count">
                <label htmlFor="cash-counted">Efectivo físico contado (MXN)</label>
                <input
                  id="cash-counted"
                  type="number"
                  min="0"
                  step="10"
                  value={countedCashInput}
                  onChange={e => setCountedCashInput(e.target.value)}
                />
                <p
                  className={`acct-diff-badge ${
                    cashDiff === 0 ? 'is-ok' : cashDiff > 0 ? 'is-warn' : 'is-err'
                  }`}
                >
                  {cashDiff === 0
                    ? 'Cuadre exacto ($0 diferencia)'
                    : `Diferencia: ${cashDiff > 0 ? '+' : '−'}${formatMxn(Math.abs(cashDiff))}`}
                </p>
              </div>

              <button type="button" className="acct-btn-primary acct-btn-full" onClick={exportCsv}>
                Descargar corte en CSV ↓
              </button>
            </article>
          </div>
        )}
      </main>

      <footer className="acct-footer">
        <div className="acct-wrap acct-footer-inner">
          <span>Lumbre Contable · Demo interactiva de sistema contable hotelero (Fabián Ramírez)</span>
          <a href={portfolioHref()}>Volver a fyramirez.dev ↗</a>
        </div>
      </footer>

      {/* Native modal dialog for new accounting entry */}
      <dialog ref={dialogRef} className="acct-dialog">
        <form onSubmit={handleAddLedgerEntry} className="acct-dialog-form">
          <div className="acct-dialog-head">
            <h2>Registrar movimiento contable</h2>
            <button
              type="button"
              className="acct-icon-close"
              aria-label="Cerrar ventana"
              onClick={() => dialogRef.current?.close()}
            >
              ×
            </button>
          </div>

          <div className="acct-dialog-grid">
            <label>
              <span>Tipo</span>
              <select
                value={entryType}
                onChange={e => {
                  const next = e.target.value as 'ingreso' | 'egreso';
                  setEntryType(next);
                  const first = ACCOUNTS.find(a => a.type === next);
                  if (first) {
                    setEntryAccount(first.code);
                    setEntryIsh(first.ish);
                  }
                }}
              >
                <option value="ingreso">Ingreso</option>
                <option value="egreso">Egreso</option>
              </select>
            </label>

            <label>
              <span>Cuenta contable</span>
              <select value={entryAccount} onChange={e => setEntryAccount(e.target.value)}>
                {availableAccounts.map(a => (
                  <option key={a.code} value={a.code}>
                    {a.code} · {a.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label>
            <span>Concepto o referencia</span>
            <input
              type="text"
              required
              placeholder="Ej. Pago de lavandería o anticipo habitación"
              value={entryConcept}
              onChange={e => setEntryConcept(e.target.value)}
            />
          </label>

          <div className="acct-dialog-grid">
            <label>
              <span>Importe total (MXN)</span>
              <input
                type="number"
                required
                min="1"
                step="1"
                placeholder="2500"
                value={entryAmount}
                onChange={e => setEntryAmount(e.target.value)}
              />
            </label>

            <label>
              <span>Método de pago</span>
              <select
                value={entryMethod}
                onChange={e => setEntryMethod(e.target.value as PaymentMethod)}
              >
                <option value="Terminal TPV">Terminal TPV</option>
                <option value="Transferencia SPEI">Transferencia SPEI</option>
                <option value="Efectivo">Efectivo</option>
                <option value="Liquidación OTA">Liquidación OTA</option>
              </select>
            </label>
          </div>

          <div className="acct-checks-row">
            <label className="acct-check">
              <input
                type="checkbox"
                checked={entryCfdi}
                onChange={e => setEntryCfdi(e.target.checked)}
              />
              <span>CFDI timbrado</span>
            </label>
            {entryType === 'ingreso' && (
              <label className="acct-check">
                <input
                  type="checkbox"
                  checked={entryIsh}
                  onChange={e => setEntryIsh(e.target.checked)}
                />
                <span>Aplica ISH (3% hospedaje)</span>
              </label>
            )}
          </div>

          <div className="acct-dialog-actions">
            <button
              type="button"
              className="acct-btn-secondary"
              onClick={() => dialogRef.current?.close()}
            >
              Cancelar
            </button>
            <button type="submit" className="acct-btn-primary">
              Guardar póliza
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
