export function isSubdirRoute(): boolean {
  if (typeof window === 'undefined') return true;
  const p = window.location.pathname;
  return /\/(?:bodega|veterinaria|hotel)\/?$/.test(p);
}

export function demoAsset(filename: string): string {
  return isSubdirRoute() ? `../assets/${filename}` : `assets/${filename}`;
}

export function portfolioHref(): string {
  return isSubdirRoute() ? '../../#encargos' : '../#encargos';
}

export function formatMxn(value: number): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(value);
}
