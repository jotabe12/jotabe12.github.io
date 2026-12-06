// Genera public/og.png (1200×630) para la vista previa al compartir en LinkedIn/WhatsApp.
// Uso: node scripts/og.mjs
import sharp from 'sharp';
const W = 1200, H = 630;
const dots = [];
for (let x = 30; x < W; x += 30) for (let y = 30; y < H; y += 30) dots.push(`<circle cx="${x}" cy="${y}" r="1.2" fill="#2a2f35"/>`);
const stats = [['1.98 M', 'denuncias procesadas'], ['25.18×', 'speedup en 3 nodos'], ['97 %', 'recall stock crítico'], ['1,000+', 'campañas banca/seguros']];
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="100%" height="100%" fill="#0f1215"/>
  ${dots.join('')}
  <rect x="0" y="0" width="${W}" height="6" fill="#fb923c"/>
  <text x="80" y="120" font-family="Consolas, monospace" font-size="22" fill="#fb923c" letter-spacing="3">● DISPONIBLE PARA PRÁCTICAS · OPEN TO INTERNSHIPS</text>
  <text x="80" y="215" font-family="Georgia, serif" font-size="78" font-weight="bold" fill="#e8e6e1">Juan Diego</text>
  <text x="80" y="300" font-family="Georgia, serif" font-size="78" font-style="italic" fill="#9db8de">Sánchez Sánchez</text>
  <text x="80" y="360" font-family="Consolas, monospace" font-size="24" fill="#a3a39e">Ciencias de la Computación (UPC) · Data, IA y software</text>
  ${stats.map(([v, l], i) => `
    <text x="${80 + i * 270}" y="490" font-family="Georgia, serif" font-size="54" font-weight="bold" fill="#9db8de">${v}</text>
    <text x="${80 + i * 270}" y="525" font-family="Consolas, monospace" font-size="18" fill="#a3a39e">${l}</text>`).join('')}
  <line x1="80" y1="420" x2="${W - 80}" y2="420" stroke="#2a2f35" stroke-width="2"/>
  <text x="${W - 80}" y="590" text-anchor="end" font-family="Consolas, monospace" font-size="20" fill="#e8e6e1">jotabe12.github.io</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile('public/og.png');
console.log('public/og.png');
