<script lang="ts">
    import { getSeoContext } from '@humanspeak/docs-kit'
    import { BlogIndexV2, loadBlogPostsMdsvex } from '@humanspeak/docs-kit/blog'

    type MdsvexModule = {
        metadata?: Record<string, unknown>
        default?: unknown
    }

    const modules = import.meta.glob('/src/routes/blog/*/+page.svx', { eager: true })
    const posts = loadBlogPostsMdsvex(modules as Record<string, MdsvexModule>)

    const seo = getSeoContext()
    if (seo) {
        seo.title = 'Blog | Svelte Purify'
        seo.description =
            'Security guides and engineering notes on preventing XSS, sanitizing untrusted HTML with DOMPurify, and building edge-safe Svelte 5 apps.'
        seo.ogTitle = 'Svelte Purify Blog'
        seo.ogTagline = 'Safe HTML rendering and XSS defense for Svelte 5.'
        seo.ogFeatures = ['Svelte 5', 'DOMPurify', 'XSS Defense', 'Edge-Safe SSR']
        seo.ogSlug = 'blog'
    }
</script>

<BlogIndexV2
    {posts}
    footerCta={{
        prefix: 'read ',
        accent: 'svelte purify docs',
        href: '/docs',
        hint: 'install in 30 seconds'
    }}
/>
