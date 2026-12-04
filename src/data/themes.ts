export const defaultTheme = 'obsidian';
export const themeKey = 'team-dogs-theme';

export const themes = [
  {
    id: 'obsidian', name: 'Obsidian', mode: 'dark',
    background: '#090A0D', panel: '#111318', text: '#F3F4F6', muted: '#8E95A5',
    line: 'rgba(255, 255, 255, 0.10)', accent: '#D9FF00', onAccent: '#090A0D', cappulune: false,
  },
  {
    id: 'graphite', name: 'Graphite', mode: 'dark',
    background: '#0C0E12', panel: '#14171F', text: '#ECEFF4', muted: '#94A0B4',
    line: 'rgba(255, 255, 255, 0.11)', accent: '#38BDF8', onAccent: '#081018', cappulune: false,
  },
  {
    id: 'crimson', name: 'Crimson', mode: 'dark',
    background: '#0C090B', panel: '#151014', text: '#F5F0F2', muted: '#A3949A',
    line: 'rgba(255, 255, 255, 0.10)', accent: '#FF4655', onAccent: '#FFFFFF', cappulune: false,
  },
  {
    id: 'paper', name: 'Paper', mode: 'light',
    background: '#F6F7F9', panel: '#FFFFFF', text: '#17191E', muted: '#606774',
    line: 'rgba(15, 23, 42, 0.10)', accent: '#2563EB', onAccent: '#FFFFFF', cappulune: false,
  },
  {
    id: 'foam', name: 'Foam', mode: 'light',
    background: '#F1EAE1', panel: '#E8DFD4', text: '#43362E', muted: '#55473E',
    line: '#DACFC1', accent: '#954F27', onAccent: '#F1EAE1', cappulune: true,
  },
  {
    id: 'dirty-light', name: 'Dirty Light', mode: 'light',
    background: '#E6DDD1', panel: '#DACFBF', text: '#3A2D25', muted: '#4E4036',
    line: '#CCC0AF', accent: '#884A28', onAccent: '#E6DDD1', cappulune: true,
  },
  {
    id: 'dirty-dark', name: 'Dirty Dark', mode: 'dark',
    background: '#37302D', panel: '#302A27', text: '#EAE3DB', muted: '#CFC7BF',
    line: '#504641', accent: '#E6A378', onAccent: '#302A27', cappulune: true,
  },
  {
    id: 'lungo', name: 'Lungo', mode: 'dark',
    background: '#392B21', panel: '#32241B', text: '#E9D5BE', muted: '#D3BDA6',
    line: '#523D30', accent: '#DAA063', onAccent: '#32241B', cappulune: true,
  },
  {
    id: 'espresso', name: 'Espresso', mode: 'dark',
    background: '#271D19', panel: '#201814', text: '#E0D4C6', muted: '#C6B9AC',
    line: '#3D3028', accent: '#E5A16D', onAccent: '#201814', cappulune: true,
  },
  {
    id: 'ristretto', name: 'Ristretto', mode: 'dark',
    background: '#181412', panel: '#100F10', text: '#DAD3CF', muted: '#C2BAB8',
    line: '#292627', accent: '#C79A87', onAccent: '#100F10', cappulune: true,
  },
] as const;
