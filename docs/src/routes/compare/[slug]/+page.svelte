<script lang="ts">
    import { ComparisonPageV2, type CompareSlugLoadData } from '@humanspeak/docs-kit'
    import { competitors, exampleLinks, ours } from '#lib/compare-data.js'

    const { data }: { data: CompareSlugLoadData } = $props()
    const others = $derived(competitors.filter((c) => c.slug !== data.competitor.slug))
    const exampleLink = $derived(exampleLinks[data.competitor.slug])
</script>

<ComparisonPageV2
    competitor={data.competitor}
    {others}
    {ours}
    getStartedHref="/docs"
    examplesHref={exampleLink?.href ?? '/examples/playground'}
    examplesLabel={exampleLink?.label ?? 'interactive sanitizer playground'}
/>
