import { readFile, writeFile } from 'node:fs/promises';

const [inputPath, outputPath] = process.argv.slice(2);

if (!inputPath || !outputPath) {
  throw new Error('Usage: node scripts/prepare-scene-viewer-glb.mjs <input.glb> <output.glb>');
}

const unsupportedExtensions = new Set(['KHR_materials_specular']);
const source = await readFile(inputPath);

if (source.toString('ascii', 0, 4) !== 'glTF' || source.readUInt32LE(4) !== 2) {
  throw new Error(`${inputPath} is not a glTF 2.0 binary (GLB) file.`);
}

const jsonLength = source.readUInt32LE(12);
const jsonChunkType = source.readUInt32LE(16);
if (jsonChunkType !== 0x4E4F534A) {
  throw new Error(`${inputPath} does not begin with a JSON GLB chunk.`);
}

const document = JSON.parse(source.subarray(20, 20 + jsonLength).toString('utf8'));
for (const property of ['extensionsUsed', 'extensionsRequired']) {
  if (Array.isArray(document[property])) {
    document[property] = document[property].filter((extension) => !unsupportedExtensions.has(extension));
    if (document[property].length === 0) delete document[property];
  }
}

for (const material of document.materials || []) {
  if (!material.extensions) continue;
  for (const extension of unsupportedExtensions) delete material.extensions[extension];
  if (Object.keys(material.extensions).length === 0) delete material.extensions;
}

const json = Buffer.from(JSON.stringify(document), 'utf8');
const padding = (4 - (json.length % 4)) % 4;
const paddedJson = Buffer.concat([json, Buffer.alloc(padding, 0x20)]);
const remainingChunks = source.subarray(20 + jsonLength);
const output = Buffer.alloc(20 + paddedJson.length + remainingChunks.length);

source.copy(output, 0, 0, 12);
output.writeUInt32LE(output.length, 8);
output.writeUInt32LE(paddedJson.length, 12);
output.writeUInt32LE(0x4E4F534A, 16);
paddedJson.copy(output, 20);
remainingChunks.copy(output, 20 + paddedJson.length);

await writeFile(outputPath, output);
