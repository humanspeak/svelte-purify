<script lang="ts">
    import { browser } from '$app/env'
    import { BrutIndexV2, getBreadcrumbContext, getSeoContext } from '@humanspeak/docs-kit'
    import { listExamples } from '#lib/examplesIndex.js'
    import posthog from 'posthog-js'

    $effect(() => {
        if (browser) posthog.capture('examples_index_viewed')
    })

    const breadcrumbs = getBreadcrumbContext()
    const seo = getSeoContext()
    if (breadcrumbs) {
        breadcrumbs.breadcrumbs = [{ title: 'Examples' }]
    }
    if (seo) {
        seo.title = 'Examples | Svelte Purify'
        seo.description =
            'Interactive HTML sanitization examples built with @humanspeak/svelte-purify — live playground, XSS stripping, DOMPurify policies, truncation, and Svelte 5 snippets.'
        seo.ogTitle = 'Examples'
        seo.ogTagline = 'Interactive HTML sanitization examples built with Svelte Purify'
        seo.ogFeatures = ['Live Playground', 'XSS Stripping', 'DOMPurify Policies', 'Snippet Hooks']
        seo.ogSlug = 'examples'
    }

    const examples = listExamples()
    const pad2 = (n: number) => String(n).padStart(2, '0')
</script>

<BrutIndexV2
    hero={{
        figLabel: 'FIG-001 · EXAMPLES INDEX',
        figId: 'FIG-001',
        sheetLabel: 'SHEET 01 / 02',
        meta: [
            { k: 'demos', v: String(examples.length) },
            { k: 'format', v: 'live examples' },
            { k: 'engine', v: 'DOMPurify' },
            { rule: 'dashed' },
            { k: 'library', v: '@humanspeak/svelte-purify' },
            { k: 'framework', v: 'svelte 5', accent: true },
            { rule: 'dashed' }
        ],
        metaFooter: '// scroll for demos',
        kicker: '// examples / live demos',
        title: { accent: 'examples', end: '.' },
        subHtml:
            'Interactive HTML sanitization demos built with <b>@humanspeak/svelte-purify</b> — live editor, XSS payload stripping, DOMPurify policy tuning, length truncation, and Svelte 5 snippet hooks.',
        ctas: [
            {
                label: 'open live playground ↗',
                href: '/examples/playground',
                primary: true
            },
            { label: 'get started', href: '/docs' },
            { label: 'compare', href: '/compare' }
        ]
    }}
    lede={{
        kicker: 'FIG-002 / DEMOS',
        title: { prefix: 'pick an ', accent: 'example', suffix: '.' },
        body: 'Each page is a self-contained, copy-pasteable demo with live source and DOMPurify config.'
    }}
    items={examples.map((example, i) => ({
        href: example.route,
        id: `№ ${pad2(i + 1)} / ${pad2(examples.length)}`,
        title: `${example.slug}.`,
        line: example.description
    }))}
    footer={{
        big: {
            prefix: 'try ',
            accent: 'xss-defense',
            href: '/examples/xss-defense',
            hint: 'test real attack payloads live'
        }
    }}
/>
