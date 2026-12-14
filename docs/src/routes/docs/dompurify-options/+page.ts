import type { PageLoad } from './$types'

export const load: PageLoad = () => ({
    title: 'DOMPurify Options',
    description:
        'Configure ALLOWED_TAGS, ALLOWED_ATTR, FORBID_TAGS, ADD_TAGS, and USE_PROFILES in @humanspeak/svelte-purify.'
})
