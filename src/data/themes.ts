export const defaultTheme = 'paper';
export const themeKey = 'team-dogs-theme';

export const themes = [
  {
    id: 'paper', name: '纸白', mode: 'light',
    background: '#f8f9fa', panel: '#ffffff', text: '#191c22', muted: '#5d6570',
    line: '#dde1e6', accent: '#3d5273', onAccent: '#ffffff', cappulune: false,
  },
  {
    id: 'acid', name: '酸核绿', mode: 'dark',
    background: '#0b0a10', panel: '#14121c', text: '#f5f1fb', muted: '#b5adc2',
    line: '#30283f', accent: '#dfff30', onAccent: '#0b0a10', cappulune: false,
  },
  {
    id: 'riot', name: '暴走粉', mode: 'dark',
    background: '#110a12', panel: '#1e111e', text: '#fff2f8', muted: '#d0afc6',
    line: '#43283c', accent: '#ff70be', onAccent: '#110a12', cappulune: false,
  },
  {
    id: 'arc', name: '电弧蓝', mode: 'dark',
    background: '#07121a', panel: '#0e1d29', text: '#eef7ff', muted: '#a5bacb',
    line: '#243d50', accent: '#71e4ff', onAccent: '#07121a', cappulune: false,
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
