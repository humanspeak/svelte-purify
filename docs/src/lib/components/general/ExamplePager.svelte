<script lang="ts">
    import { PagerV2 } from '@humanspeak/docs-kit'
    import { listExamples } from '#lib/examplesIndex.js'

    const items = listExamples().map((example) => ({
        href: example.route,
        label: `${example.slug}.`
    }))
</script>

<PagerV2 {items} ariaLabel="Example pagination" />
