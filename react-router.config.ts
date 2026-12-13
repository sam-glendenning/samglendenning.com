import { createHash } from 'node:crypto';
import { glob, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Config } from '@react-router/dev/config';

const INLINE_SCRIPT = /<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g;
const HASHES_PLACEHOLDER = '__INLINE_SCRIPT_HASHES__';

// Static hosting can't issue per-request CSP nonces, so React Router's inline
// scripts are allowed by hash in the CSP headers instead.
const writeInlineScriptHashes = async (clientDirectory: string) => {
  const hashes = new Set<string>();

  for await (const file of glob('**/*.html', { cwd: clientDirectory })) {
    const html = await readFile(join(clientDirectory, file), 'utf8');
    for (const [, script] of html.matchAll(INLINE_SCRIPT)) {
      hashes.add(`'sha256-${createHash('sha256').update(script).digest('base64')}'`);
    }
  }

  for (const file of ['.htaccess', '_headers']) {
    const path = join(clientDirectory, file);
    const headers = await readFile(path, 'utf8');
    if (!headers.includes(HASHES_PLACEHOLDER)) {
      throw new Error(`${HASHES_PLACEHOLDER} missing from ${path}`);
    }
    await writeFile(path, headers.replace(HASHES_PLACEHOLDER, [...hashes].join(' ')));
  }
};

export default {
  appDirectory: 'src',
  ssr: false,
  async prerender({ getStaticPaths }) {
    return [...getStaticPaths()]
  },
  async buildEnd({ reactRouterConfig }) {
    await writeInlineScriptHashes(join(reactRouterConfig.buildDirectory, 'client'));
  },
} satisfies Config;
