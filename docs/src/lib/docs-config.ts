import type { DocsKitConfig } from '@humanspeak/docs-kit'

export const docsConfig: DocsKitConfig = {
    name: 'Svelte Purify',
    slug: 'purify',
    npmPackage: '@humanspeak/svelte-purify',
    repo: 'humanspeak/svelte-purify',
    url: 'https://purify.svelte.page',
    description:
        'Svelte Purify is a lightweight HTML sanitization component for Svelte 5 powered by DOMPurify — XSS defense, full DOMPurify config passthrough, output truncation, Svelte 5 snippet hooks, and SSR-safe edge rendering.',
    keywords: [
        'svelte',
        'svelte-5',
        'sveltekit',
        'dompurify',
        'html-sanitization',
        'xss-protection',
        'safe-html',
        'sanitize-html',
        'security',
        'typescript'
    ],
    defaultFeatures: ['DOMPurify Engine', 'Full Config API', 'Svelte 5 Snippets', 'SSR-Safe Edge'],
    fallbackStars: 10
}

const REPO_BLOB = `https://github.com/${docsConfig.repo}/blob/main`
const EXAMPLES_DIR = 'docs/src/lib/examples'

/**
 * Build the GitHub URL for an example demo component shipped with the docs site.
 *
 * @param file Path inside `docs/src/lib/examples/` (e.g. `playground/demos/LivePlayground.svelte`).
 * @returns Absolute URL to the file on the `main` branch.
 */
export const exampleSourceUrl = (file: string): string => `${REPO_BLOB}/${EXAMPLES_DIR}/${file}`
