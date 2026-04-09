// 4-color palette: black · dark-green · green · white
export const theme = {
  colors: {
    bg:      '#0a0f0a',   // deep black with green tint
    surface: '#111a11',   // dark green-black card surface
    primary: '#4ade80',   // bright green (primary action)
    text:    '#f0f7f0',   // near-white with green tint

    // derived
    muted:         'rgba(240,247,240,0.50)',
    subtle:        'rgba(240,247,240,0.20)',
    border:        'rgba(74,222,128,0.12)',
    primaryBg:     'rgba(74,222,128,0.08)',
    primaryBorder: 'rgba(74,222,128,0.30)',
    btnText:       '#050f05',   // very dark for contrast on green button

    // status
    ok:    '#4ade80',
    okBg:  'rgba(74,222,128,0.10)',
    err:   '#f87171',
    errBg: 'rgba(248,113,113,0.10)',

    // surface variants
    surfaceHigh: '#162016',  // slightly lighter card
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 },
  radius:  { sm: 8, md: 12, lg: 16, xl: 22, pill: 999 },
  font:    { xs: 11, sm: 13, md: 15, lg: 17, xl: 22, xxl: 28, hero: 38 },
};
