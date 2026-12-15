export const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

export const rgbStringToRgb = (rgbString) => {
  const match = rgbString.match(/[\d.]+/g);
  if (!match || match.length < 3) return null;
  return {
    r: Math.round(parseFloat(match[0])),
    g: Math.round(parseFloat(match[1])),
    b: Math.round(parseFloat(match[2]))
  };
};

/**
 * Remplace 'var(--nom)' par la valeur de la variable CSS (palette déclarée dans _variables.scss)
 */
export const resolveCssColor = (color) => {
  const match = /^var\(\s*(--[\w-]+)\s*\)$/.exec(color.trim());
  if (!match || typeof document === 'undefined') return color.trim();
  const value = getComputedStyle(document.documentElement).getPropertyValue(match[1]).trim();
  return value ? resolveCssColor(value) : color.trim();
};

export const getLuminance = (rgb) => {
  if (!rgb) return 0.5;
  
  const { r, g, b } = rgb;
  
  const rNorm = r / 255;
  const gNorm = g / 255;
  const bNorm = b / 255;
  
  const rLinear = rNorm <= 0.03928 ? rNorm / 12.92 : Math.pow((rNorm + 0.055) / 1.055, 2.4);
  const gLinear = gNorm <= 0.03928 ? gNorm / 12.92 : Math.pow((gNorm + 0.055) / 1.055, 2.4);
  const bLinear = bNorm <= 0.03928 ? bNorm / 12.92 : Math.pow((bNorm + 0.055) / 1.055, 2.4);
  
  return 0.2126 * rLinear + 0.7152 * gLinear + 0.0722 * bLinear;
};

/**
 * Déterminer la couleur du texte en fonction du contraste
 */
export const getContrastColor = (backgroundColor) => {
  if (!backgroundColor) return '#000000';
  
  const color = resolveCssColor(backgroundColor);
  let rgb;
  
  if (color.startsWith('#')) {
    rgb = hexToRgb(color);
  } else if (color.startsWith('rgb')) {
    rgb = rgbStringToRgb(color);
  } else {
    return '#000000'; // Défaut
  }
  
  const luminance = getLuminance(rgb);
  
  return luminance > 0.5 ? '#000000' : '#ffffff';
};
