import type { Language } from '../shared/types';

export interface ColorOption {
  color: string;
  id: string;
  label: string;
  value: string;
  border?: string;
}

const colorMap: Record<string, string> = {
  black: '#020101',
  grey: '#99a4a9',
  brown: '#694132',
  white: '#fff',
  blue: '#165272',
  yellow: '#facc15',
  orange: '#fb923c',
  red: '#db1139',
  purple: '#a0738f',
  green: '#3c763d',
  gold: '#d3af37',
  silver: '#d1d5db',
  pink: '#de48c6',
};

const colorList = [
  'black',
  'grey',
  'brown',
  'white',
  'blue',
  'yellow',
  'orange',
  'red',
  'purple',
  'green',
  'gold',
  'silver',
  'pink',
];

interface GetColorOptionsParams {
  language: Language;
  borderColor?: string;
  colors?: string[];
}

const getColorOptions = ({
  colors = colorList,
  language,
  borderColor,
}: GetColorOptionsParams): ColorOption[] =>
  colors
    .filter((color) => colorMap[color] && language[color])
    .map((color) => ({
      label: language[color],
      value: color,
      id: color,
      color: colorMap[color],
      ...(colorMap[color] === '#fff' && borderColor && { border: borderColor }),
    }))
    .sort((a, b) => a.label.localeCompare(b.label));

// Sort colors based on their translated names
const sortColorsByTranslation = (colors: string[], language: Language) =>
  [...colors].sort((a, b) => {
    // Fallback to original if translation is missing
    const aTranslated = language[a.toLowerCase()] || a;
    const bTranslated = language[b.toLowerCase()] || b;

    // Compare using localeCompare for proper alphabetical sorting
    return aTranslated.localeCompare(bTranslated, undefined, {
      sensitivity: 'base',
    });
  });

export { colorList, colorMap, getColorOptions, sortColorsByTranslation };
