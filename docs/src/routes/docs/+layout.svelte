<script lang="ts">
    import { browser } from '$app/env'
    import { afterNavigate } from '$app/navigation'
    import { page } from '$app/state'
    import '@fontsource-variable/inter/index.css'
    import '@fontsource-variable/jetbrains-mono/index.css'
    import { DocsLayoutV2, PagerV2 } from '@humanspeak/docs-kit'
    import posthog from 'posthog-js'
    import favicon from '#lib/assets/logo.svg'
    import { docsConfig } from '#lib/docs-config.js'
    import { docsPagerItems, docsSections, headerNav, purifyLoveAndRespect } from '#lib/docsNav.js'
    import sitemapManifest from '#lib/sitemap-manifest.json'
    import rootPkg from '../../../../package.json'

    const PKG_VERSION = rootPkg.version
    const { children, data } = $props()

    const purifyFaqs: { q: string; a: string }[] = [
        {
            q: 'Why use @humanspeak/svelte-purify instead of raw {@html} in Svelte 5?',
            a: 'Svelte’s built-in {@html} directive injects strings directly into the DOM with zero XSS filtering. @humanspeak/svelte-purify runs every string through DOMPurify before rendering, stripping <script> tags, inline event handlers like onerror, and unsafe javascript: URLs automatically.'
        },
        {
            q: 'Does Svelte Purify work with SvelteKit SSR and Cloudflare Workers?',
            a: 'Yes. SveltePurify is SSR-safe and has zero jsdom dependency. On the server it renders safely without accessing window, then sanitizes with the browser DOMPurify engine and mounts cleanly on the client — making it compatible with Cloudflare Workers, Pages, Vercel Edge, and Node.'
        },
        {
            q: 'Can I pass custom DOMPurify configuration options?',
            a: 'Yes. Pass any DOMPurify Config object via the options prop (ALLOWED_TAGS, ALLOWED_ATTR, FORBID_TAGS, ADD_TAGS, ADD_ATTR, USE_PROFILES, and more). Svelte Purify enforces RETURN_DOM: false and RETURN_DOM_FRAGMENT: false so the output is always a safe HTML string.'
        },
        {
            q: 'When should I use Svelte Purify vs @humanspeak/svelte-markdown?',
            a: 'Use @humanspeak/svelte-purify when your input is raw HTML (CMS rich text, user profiles, third-party embeds, email previews). Use @humanspeak/svelte-markdown when your input is Markdown — and combine both when rendering Markdown containing untrusted raw HTML blocks.'
        }
    ]

    afterNavigate(({ shallow, type }) => {
        if (shallow && type === 'goto') return

        if (browser) {
            posthog.capture('doc_page_viewed', {
                pathname: page.url.pathname,
                slug: page.url.pathname.replace(/^\/docs\/?/, '') || 'index',
                title: (page.data?.title as string | undefined) ?? undefined
            })
        }
    })
</script>

<DocsLayoutV2
    config={docsConfig}
    {favicon}
    sections={docsSections}
    otherProjects={data.otherProjects}
    loveAndRespect={purifyLoveAndRespect}
    version={PKG_VERSION}
    nav={headerNav}
    siteUrl={docsConfig.url}
    faqs={purifyFaqs}
    faqRoute="/docs"
    sitemapManifest={sitemapManifest as Record<string, string>}
>
    {@render children()}
    {#snippet pager()}
        <PagerV2 items={docsPagerItems} counterLabel="doc" ariaLabel="Docs pagination" />
    {/snippet}
</DocsLayoutV2>
