export function numberToGlyphs(num: number): number[] {
  const glyphs: number[] = [];

  const thousands = Math.floor(num / 1000) * 1000;
  if (thousands) glyphs.push(thousands);

  const hundreds = Math.floor((num % 1000) / 100) * 100;
  if (hundreds) glyphs.push(hundreds);

  const tens = Math.floor((num % 100) / 10) * 10;
  if (tens) glyphs.push(tens);

  const ones = num % 10;
  if (ones) glyphs.push(ones);

  return glyphs;
}
