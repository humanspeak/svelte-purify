import type { PageLoad } from './$types'

export const load: PageLoad = () => ({
    title: 'Get Started',
    description:
        'Install @humanspeak/svelte-purify and safely sanitize untrusted HTML in Svelte 5 with DOMPurify, full Config passthrough, truncation, and SSR-safe edge rendering.'
})
