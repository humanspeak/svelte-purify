<script lang="ts">
    import { page } from '$app/state'
    import { localStore } from '#lib/state/localStore.svelte.js'
    import { SveltePurify } from '@humanspeak/svelte-purify'

    const DEFAULT_HTML = `<h3>Welcome to the HTML Playground</h3>
<p>Edit this markup live — safe tags like <strong>strong</strong>, <em>em</em>, <code>code</code>, <sup>sup</sup>, and <sub>sub</sub> stay intact.</p>
<p>Watch what happens to executable tags below:</p>
<script>alert('blocked')${'</scr' + 'ipt>'}
<iframe src="about:blank"></iframe>
<details open>
  <summary>Safe interactive disclosure</summary>
  <p>Native HTML elements like <code>&lt;details&gt;</code> survive sanitization cleanly.</p>
</details>`

    let urlHtml = page.url.searchParams.get('html')
    if (urlHtml) {
        try {
            urlHtml = decodeURIComponent(urlHtml)
        } catch {
            urlHtml = null
        }
    }

    const stored = localStore<string>('purify-playground-html', DEFAULT_HTML, urlHtml)
    let rawHtml = $state(stored.value)

    $effect(() => {
        stored.value = rawHtml
    })

    const reset = () => {
        rawHtml = DEFAULT_HTML
    }
</script>

<div class="grid w-full gap-4 p-4 md:grid-cols-2">
    <div class="flex flex-col gap-2">
        <div class="text-muted-foreground flex items-center justify-between font-mono text-xs">
            <span>RAW INPUT ({rawHtml.length} chars)</span>
            <button
                type="button"
                onclick={reset}
                class="border-border hover:bg-muted border px-2 py-0.5 text-xs"
            >
                reset
            </button>
        </div>
        <textarea
            bind:value={rawHtml}
            rows={11}
            aria-label="Raw HTML input"
            class="border-border bg-background text-foreground w-full resize-y border p-3 font-mono text-xs leading-relaxed focus:outline-none"
        ></textarea>
    </div>
    <div class="flex flex-col gap-2">
        <div class="text-muted-foreground font-mono text-xs">SANITIZED RENDER</div>
        <div
            class="prose-v2 prose prose-sm border-border bg-background dark:prose-invert min-h-[220px] max-w-none flex-1 overflow-auto border p-4"
        >
            <SveltePurify html={rawHtml}>
                {#snippet postHtml(sanitizedLength)}
                    <div
                        class="border-border text-muted-foreground mt-4 border-t pt-2 font-mono text-[11px]"
                    >
                        sanitized output: {sanitizedLength} chars · stripped {Math.max(
                            0,
                            rawHtml.length - sanitizedLength
                        )} chars
                    </div>
                {/snippet}
            </SveltePurify>
        </div>
    </div>
</div>
