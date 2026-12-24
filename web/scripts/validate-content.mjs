// Valida contenido/web.json contra su esquema y comprueba que cada foto existe.
// Si algo falla, la compilación se detiene y la web anterior sigue en línea.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

const root = process.env.CONTENIDO_DIR ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'contenido');
const read = (file) => JSON.parse(readFileSync(path.join(root, file), 'utf8'));

const schema = read('web.schema.json');
const content = read('web.json');

const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(schema);

const errors = [];
if (!validate(content)) {
  for (const error of validate.errors ?? []) errors.push(`${error.instancePath || '/'} ${error.message}`);
}

const photos = [
  ...content.catalogo.flatMap((categoria) => categoria.productos.flatMap((p) => [p.foto, p.fotoFicha])),
  ...content.equipo.map((persona) => persona.foto),
  ...(content.instagram?.fotos ?? []).map(({ foto }) => foto),
  content.portada?.fotoTarjeta,
].filter(Boolean);

for (const photo of photos) {
  if (!existsSync(path.join(root, photo))) errors.push(`No existe la foto ${photo}`);
}

// Los ids no se repiten y cada familia existe en su categoría.
const ids = new Set();
for (const { id, familias = [], productos } of content.catalogo) {
  for (const producto of productos) {
    if (ids.has(producto.id)) errors.push(`El id de producto ${producto.id} está repetido`);
    ids.add(producto.id);
    if (producto.familia && !familias.some((familia) => familia.id === producto.familia)) {
      errors.push(`La familia ${producto.familia} de ${producto.id} no está en la categoría ${id}`);
    }
  }
}

if (errors.length) {
  console.error('contenido/web.json no es válido:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(`contenido/web.json válido (versión ${content.version}, ${photos.length} fotos).`);
