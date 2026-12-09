/** Contorno del sello de verificación (compartido web + cartel OG). */
export function contornoSelloInsignia(picos = 12) {
  const cx = 28;
  const cy = 28;
  const exterior = 26;
  const interior = 22;
  const coords: string[] = [];
  for (let i = 0; i < picos * 2; i++) {
    const angulo = (Math.PI * 2 * i) / (picos * 2) - Math.PI / 2;
    const radio = i % 2 === 0 ? exterior : interior;
    coords.push(`${(cx + radio * Math.cos(angulo)).toFixed(2)},${(cy + radio * Math.sin(angulo)).toFixed(2)}`);
  }
  return `M ${coords.join(" L ")} Z`;
}