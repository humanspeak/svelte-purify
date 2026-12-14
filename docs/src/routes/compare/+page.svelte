<script lang="ts">
    import { browser } from '$app/env'
    import { CompareIndexV2 } from '@humanspeak/docs-kit'
    import { competitors, ours } from '#lib/compare-data.js'
    import posthog from 'posthog-js'

    $effect(() => {
        if (browser) {
            posthog.capture('compare_index_viewed')
        }
    })
</script>

<CompareIndexV2
    {competitors}
    {ours}
    getStartedHref="/docs"
    introHtml="Honest, side-by-side comparisons of <b>@humanspeak/svelte-purify</b> against every major HTML sanitization approach in Svelte — <b>dompurify</b>, <b>isomorphic-dompurify</b>, <b>sanitize-html</b>, and raw <code>&#123;@html&#125;</code>. Feature matrices, trade-offs, edge compatibility, and verdicts. No spin."
/>
