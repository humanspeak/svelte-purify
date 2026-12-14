<script lang="ts">
    import { SveltePurify, type Config } from '@humanspeak/svelte-purify'

    const ARTICLE_HTML = `<p><strong>Svelte Purify</strong> sanitizes untrusted HTML through DOMPurify before rendering in Svelte 5. Combine <code>maxLength</code> with <code>ALLOWED_TAGS: []</code> when building clean plain-text feed excerpts or card previews.</p>`

    let maxLength = $state(95)
    let stripTags = $state(true)

    const options: Config | undefined = $derived(stripTags ? { ALLOWED_TAGS: [] } : undefined)
</script>

<div class="flex w-full flex-col gap-4 p-4">
    <div class="flex flex-wrap items-center gap-4 font-mono text-xs">
        <label class="flex items-center gap-2">
            <span class="text-muted-foreground">maxLength</span>
            <input type="range" min="30" max="240" step="5" bind:value={maxLength} />
            <span class="text-foreground w-12 font-semibold">{maxLength}</span>
        </label>
        <label class="flex cursor-pointer items-center gap-2">
            <input type="checkbox" bind:checked={stripTags} />
            <span>Plain-text excerpt (<code>ALLOWED_TAGS: []</code>)</span>
        </label>
    </div>

    <div class="border-border bg-background border p-4">
        <div class="prose-v2 prose prose-sm dark:prose-invert max-w-none">
            <SveltePurify html={ARTICLE_HTML} {options} {maxLength}>
                {#snippet postHtml(fullLength)}
                    <div class="text-muted-foreground mt-3 font-mono text-[11px]">
                        {#if fullLength > maxLength}
                            …truncated at {maxLength} / {fullLength} chars
                        {:else}
                            showing full sanitized output ({fullLength} chars)
                        {/if}
                    </div>
                {/snippet}
            </SveltePurify>
        </div>
    </div>
</div>
