<script lang="ts">
    import { SveltePurify } from '@humanspeak/svelte-purify'

    let html = $state(
        '<p><strong>Deploy status:</strong> All 11 docs sites passed build and link verification.</p>'
    )

    const setEmptyPayload = () => {
        html = `<script>alert('only malicious content')${'</scr' + 'ipt>'}`
    }

    const setNormalPayload = () => {
        html =
            '<p><strong>Deploy status:</strong> All 11 docs sites passed build and link verification.</p>'
    }
</script>

<div class="flex w-full flex-col gap-4 p-4">
    <div class="flex flex-wrap gap-2">
        <button
            type="button"
            onclick={setNormalPayload}
            class="border-border hover:bg-muted border px-3 py-1.5 font-mono text-xs"
        >
            Load safe HTML
        </button>
        <button
            type="button"
            onclick={setEmptyPayload}
            class="border-border hover:bg-muted border px-3 py-1.5 font-mono text-xs"
        >
            Load script-only payload
        </button>
    </div>

    <div class="border-border bg-background border p-4">
        <SveltePurify {html}>
            {#snippet preHtml(length)}
                <div
                    class="border-border text-muted-foreground mb-2 flex items-center justify-between border-b pb-2 font-mono text-[11px]"
                >
                    <span>preHtml snippet</span>
                    <span>sanitized length: {length} chars</span>
                </div>
            {/snippet}

            {#snippet postHtml(length)}
                <div
                    class="border-border text-muted-foreground mt-3 border-t pt-2 font-mono text-[11px]"
                >
                    {#if length === 0}
                        postHtml snippet: nothing safe remained after DOMPurify stripped the
                        payload.
                    {:else}
                        postHtml snippet: rendered {length} sanitized characters.
                    {/if}
                </div>
            {/snippet}
        </SveltePurify>
    </div>
</div>
