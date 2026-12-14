import type { PageLoad } from './$types'

export const load: PageLoad = () => ({
    title: 'SSR & Edge Rendering',
    description:
        'How @humanspeak/svelte-purify stays SSR-safe with zero jsdom dependency on Cloudflare Workers, Pages, Vercel Edge, and Node.'
})
