export interface ExampleCatalogItem {
    slug: string
    title: string
    description: string
    route: string
    docHref: string
    docTitle: string
}

export const examplesCatalog: ExampleCatalogItem[] = [
    {
        slug: 'playground',
        title: 'Interactive Playground',
        description:
            'Edit raw HTML live, test attack payloads, share via ?html= URL params, and inspect the sanitized DOMPurify output side-by-side.',
        route: '/examples/playground',
        docHref: '/docs',
        docTitle: 'Get Started'
    },
    {
        slug: 'xss-defense',
        title: 'XSS Attack Stripping',
        description:
            'Throw real script tags, inline onerror handlers, javascript: links, and SVG payloads at SveltePurify and watch DOMPurify neutralize every vector.',
        route: '/examples/xss-defense',
        docHref: '/docs/security',
        docTitle: 'Security & XSS Defense'
    },
    {
        slug: 'policy-presets',
        title: 'DOMPurify Policy Presets',
        description:
            'Switch between strict text-only, inline formatting, FORBID_TAGS, and ADD_TAGS policies using full DOMPurify Config passthrough.',
        route: '/examples/policy-presets',
        docHref: '/docs/dompurify-options',
        docTitle: 'DOMPurify Options'
    },
    {
        slug: 'truncation',
        title: 'Length Truncation',
        description:
            'Bound sanitized HTML output with maxLength and live character telemetry for feeds, previews, and card excerpts.',
        route: '/examples/truncation',
        docHref: '/docs/snippets-and-truncation',
        docTitle: 'Snippets & Truncation'
    },
    {
        slug: 'snippet-hooks',
        title: 'preHtml & postHtml Snippets',
        description:
            'Wrap sanitized output with reactive Svelte 5 {#snippet} headers and footers that receive the sanitized HTML length.',
        route: '/examples/snippet-hooks',
        docHref: '/docs/snippets-and-truncation',
        docTitle: 'Snippets & Truncation'
    },
    {
        slug: 'markdown-sanitization',
        title: 'Markdown + HTML Defense',
        description:
            'Sanitize untrusted raw HTML alongside markdown pipelines and see when to pair Svelte Purify with @humanspeak/svelte-markdown.',
        route: '/examples/markdown-sanitization',
        docHref: '/docs/security',
        docTitle: 'Security & XSS Defense'
    }
]

export const listExamples = (): ExampleCatalogItem[] => examplesCatalog

export const getExampleDocLink = (slug: string): { href: string; title: string } | null => {
    const item = examplesCatalog.find((e) => e.slug === slug)
    if (!item) return null
    return { href: item.docHref, title: item.docTitle }
}
