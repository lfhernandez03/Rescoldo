// Falla si una guerra cita una fuente que no existe en src/content/fuentes.
import { readdirSync, readFileSync } from 'node:fs';

const GUERRAS = 'src/content/guerras';
const FUENTES = 'src/content/fuentes';

const fuentes = new Set(
  readdirSync(FUENTES)
    .filter((archivo) => archivo.endsWith('.yaml'))
    .map((archivo) => archivo.replace(/\.yaml$/, '')),
);
const errores: string[] = [];
let citas = 0;

for (const archivo of readdirSync(GUERRAS).filter((nombre) => nombre.endsWith('.mdx'))) {
  const texto = readFileSync(`${GUERRAS}/${archivo}`, 'utf8');
  for (const cita of texto.matchAll(/<Cita\b[^>]*>/g)) {
    citas++;
    const id = cita[0].match(/\sfuente=(["'])(.*?)\1/)?.[2];
    if (id && fuentes.has(id)) continue;
    const linea = texto.slice(0, cita.index).split('\n').length;
    const motivo = id ? `no existe la fuente "${id}"` : 'falta fuente="id"';
    errores.push(`${GUERRAS}/${archivo}:${linea} ${motivo}`);
  }
}

if (errores.length > 0) {
  console.error(errores.join('\n'));
  process.exit(1);
}
console.log(`Citas correctas: ${citas}. Fuentes disponibles: ${fuentes.size}.`);
