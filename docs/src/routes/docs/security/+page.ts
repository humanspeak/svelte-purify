import type { PageLoad } from './$types'

export const load: PageLoad = () => ({
    title: 'Security & XSS Defense',
    description:
        'How @humanspeak/svelte-purify neutralizes XSS vectors, pairs with Content Security Policy, and complements @humanspeak/svelte-markdown.'
})
