import { readFileSync, writeFileSync } from 'node:fs';

const packageJson = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const lock = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url), 'utf8'));
const runtime = new Set(Object.keys(packageJson.dependencies ?? {}));
const development = new Set(Object.keys(packageJson.devDependencies ?? {}));
const packages = new Map();

for (const [path, metadata] of Object.entries(lock.packages)) {
  if (!path || !metadata.version) continue;

  const name = path.slice(path.lastIndexOf('node_modules/') + 'node_modules/'.length);
  const key = `${name}@${metadata.version}`;
  const isDirect = path === `node_modules/${name}`;
  const group = isDirect && runtime.has(name)
    ? 'runtime'
    : isDirect && development.has(name)
      ? 'development'
      : 'transitive';
  const previous = packages.get(key);

  if (!metadata.license) {
    throw new Error(`Licença ausente no package-lock.json para ${key}`);
  }

  if (previous && previous.license !== metadata.license) {
    throw new Error(`Licenças divergentes no package-lock.json para ${key}`);
  }

  if (!previous || (previous.group === 'transitive' && group !== 'transitive')) {
    packages.set(key, { name, version: metadata.version, license: metadata.license, group });
  }
}

const groupOrder = { runtime: 0, development: 1, transitive: 2 };
const entries = [...packages.values()].sort((a, b) =>
  groupOrder[a.group] - groupOrder[b.group] ||
  a.name.localeCompare(b.name, 'en') ||
  a.version.localeCompare(b.version, 'en'),
);
const destination = new URL('../src/app/data/package-licenses.ts', import.meta.url);
const source = `// Gerado por npm run licenses:update a partir de package-lock.json.\n` +
  `export type PackageGroup = 'runtime' | 'development' | 'transitive';\n\n` +
  `export interface PackageLicense {\n` +
  `  name: string;\n  version: string;\n  license: string;\n  group: PackageGroup;\n}\n\n` +
  `export const packageLicenses: PackageLicense[] = ${JSON.stringify(entries, null, 2)};\n`;

writeFileSync(destination, source);
console.log(`Inventário gerado: ${entries.length} pacotes e versões.`);
