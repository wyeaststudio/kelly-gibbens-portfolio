const number = '([+-]?(?:\\d*\\.\\d+|\\d+\\.?\\d*)(?:e[+-]?\\d+)?)';
const oklchPattern = new RegExp(
  `^oklch\\(\\s*${number}(%)?\\s+${number}\\s+${number}(?:deg)?\\s*(?:/\\s*(1|100%)\\s*)?\\)$`,
  'i',
);
const labPattern = new RegExp(
  `^lab\\(\\s*${number}%?\\s+${number}\\s+${number}\\s*(?:/\\s*(1|100%)\\s*)?\\)$`,
  'i',
);

function luminanceFromLinearRgb(red: number, green: number, blue: number): number | null {
  const channels = [red, green, blue];
  if (channels.some((channel) => !Number.isFinite(channel) || channel < -0.000001 || channel > 1.000001)) {
    return null;
  }
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function luminanceFromXyz(x: number, y: number, z: number): number | null {
  return luminanceFromLinearRgb(
    (12831 / 3959) * x - (329 / 214) * y - (1974 / 3959) * z,
    (-851781 / 878810) * x + (1648619 / 878810) * y + (36519 / 878810) * z,
    (705 / 12673) * x - (2585 / 12673) * y + (705 / 667) * z,
  );
}

function labLuminance(match: RegExpExecArray): number | null {
  const lightness = Number(match[1]);
  const a = Number(match[2]);
  const b = Number(match[3]);
  if (lightness < 0 || lightness > 100) return null;

  const fy = (lightness + 16) / 116;
  const inverse = (value: number) => value ** 3 > 216 / 24389
    ? value ** 3
    : (116 * value - 16) / (24389 / 27);
  const x = inverse(fy + a / 500) * (0.3457 / 0.3585);
  const y = inverse(fy);
  const z = inverse(fy - b / 200) * ((1 - 0.3457 - 0.3585) / 0.3585);

  // CSS Lab uses D50; sRGB luminance uses D65.
  const x65 = 0.955473421488075 * x - 0.02309845494876471 * y + 0.06325924320057072 * z;
  const y65 = -0.0283697093338637 * x + 1.0099953980813041 * y + 0.021041441191917323 * z;
  const z65 = 0.012314014864481998 * x - 0.020507649298898964 * y + 1.330365926242124 * z;
  return luminanceFromXyz(x65, y65, z65);
}

function relativeLuminance(color: string): number | null {
  const text = color.trim();
  const lab = labPattern.exec(text);
  if (lab) return labLuminance(lab);
  const match = oklchPattern.exec(text);
  if (!match) return null;

  const lightness = Number(match[1]) / (match[2] ? 100 : 1);
  const chroma = Number(match[3]);
  const hue = Number(match[4]) * Math.PI / 180;
  if (lightness < 0 || lightness > 1 || chroma < 0) return null;

  const a = chroma * Math.cos(hue);
  const b = chroma * Math.sin(hue);
  // Convert OKLab to D65 XYZ before calculating linear-sRGB luminance.
  const l = (lightness + 0.3963377773761749 * a + 0.2158037573099136 * b) ** 3;
  const m = (lightness - 0.1055613458156586 * a - 0.0638541728258133 * b) ** 3;
  const s = (lightness - 0.0894841775298119 * a - 1.2914855480194092 * b) ** 3;
  return luminanceFromXyz(
    1.2268798758459243 * l - 0.5578149944602171 * m + 0.2813910456659647 * s,
    -0.0405757452148008 * l + 1.112286803280317 * m - 0.0717110580655164 * s,
    -0.0763729366746601 * l - 0.4214933324022432 * m + 1.5869240198367816 * s,
  );
}

export function contrastRatio(foreground: string, background: string): number | null {
  const first = relativeLuminance(foreground);
  const second = relativeLuminance(background);
  if (first === null || second === null) return null;
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

export function contrastLevel(ratio: number): 'AAA' | 'AA' | 'Fail' {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  return 'Fail';
}
