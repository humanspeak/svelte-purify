import type { PageLoad } from './$types'

export const load: PageLoad = () => ({
    title: 'Snippets & Truncation',
    description:
        'Use Svelte 5 preHtml and postHtml snippets and maxLength truncation with @humanspeak/svelte-purify.'
})
