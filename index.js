import { createRequire } from 'node:module';
import path from 'node:path';

function resolveDep(name) {
  const candidates = [
    path.join(process.resourcesPath, 'app.asar', 'dsh', 'node_modules', '@deepseek-ai', 'dsh', 'package.json'),
    path.join(process.env.DSH_INSTALL_DIR || '', 'package.json'),
  ];
  for (const candidate of candidates) {
    try {
      return createRequire(candidate)(name);
    } catch (error) {
      void error;
    }
  }
  return createRequire(import.meta.url)(name);
}

const z = resolveDep('@deepseek-ai/schemastery');

export const Config = z.object({
  mode: z.union([z.const('hidden'), z.const('rail')]).default('hidden').volatile(),
});

export function apply() {}
