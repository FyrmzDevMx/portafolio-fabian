import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

export const portfolioTheme = defineTheme({
  name: 'portfolio',
  extends: neutralTheme,
  color: {accent: ['#713018', '#f0a083'], neutralStyle: 'warm'},
  tokens: {
    '--color-background-surface': ['#fffdf8', '#211d19'],
    '--color-background-body': ['#f4f0e8', '#171513'],
    '--color-background-card': ['#fffdf8', '#211d19'],
    '--color-background-muted': ['#e8e0d4', '#302922'],
    '--color-accent': ['#713018', '#f0a083'],
    '--color-on-accent': ['#211d19', '#211d19'],
    '--color-accent-muted': ['#f0ddd0', '#593426'],
    '--color-text-primary': ['#211d19', '#f7f0e5'],
    '--color-text-secondary': ['#665d54', '#c8baaa'],
    '--color-text-accent': ['#81391f', '#f0a083'],
    '--color-border': ['#ded5c8', '#493d33'],
    '--color-border-emphasized': ['#b4a596', '#68594b'],
  },
  typography: {
    scale: {base: 16, ratio: 1.2},
    body: {family: 'Onest', fallbacks: 'ui-sans-serif, system-ui, sans-serif'},
    heading: {family: 'Syne', fallbacks: 'ui-sans-serif, system-ui, sans-serif', weight: 'bold'},
  },
  components: {
    button: {
      'variant:primary': {color: '#fffdf8', backgroundColor: '#713018'},
    },
  },
});
