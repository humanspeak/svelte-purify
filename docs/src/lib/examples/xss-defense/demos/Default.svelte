<script lang="ts">
    import { SveltePurify } from '@humanspeak/svelte-purify'

    interface AttackPreset {
        id: string
        label: string
        payload: string
    }

    const presets: AttackPreset[] = [
        {
            id: 'script',
            label: '<script> tag',
            payload: `<p>Comment body: <strong>Hello!</strong></p><script>alert('XSS')${'</scr' + 'ipt>'}`
        },
        {
            id: 'onerror',
            label: 'img onerror',
            payload: `<p>Avatar preview:</p><img src="invalid-url" onerror="alert('XSS')" alt="Sanitized image" />`
        },
        {
            id: 'javascript-url',
            label: 'javascript: href',
            payload: `<p>Click link: <a href="javascript:alert('XSS')" title="Link">suspicious link</a> vs <a href="https://svelte.page">safe link</a>.</p>`
        },
        {
            id: 'svg-onload',
            label: 'SVG onload',
            payload: `<p>Inline graphic:</p><svg onload="alert('XSS')" width="120" height="32"><rect width="120" height="32" fill="#3dbba0" rx="4" /></svg>`
        }
    ]

    let activeId = $state(presets[0].id)
    const active = $derived(presets.find((p) => p.id === activeId) ?? presets[0])
</script>

<div class="flex w-full flex-col gap-4 p-4">
    <div class="flex flex-wrap gap-2">
        {#each presets as preset (preset.id)}
            <button
                type="button"
                onclick={() => (activeId = preset.id)}
                class="border px-3 py-1.5 font-mono text-xs transition-colors {activeId ===
                preset.id
                    ? 'border-brand-500 bg-brand-500/15 text-foreground font-semibold'
                    : 'border-border bg-background text-muted-foreground hover:text-foreground'}"
            >
                {preset.label}
            </button>
        {/each}
    </div>

    <div class="grid gap-4 md:grid-cols-2">
        <div class="border-border bg-background border p-3">
            <div class="text-muted-foreground mb-2 font-mono text-[11px] uppercase">
                Untrusted Input
            </div>
            <pre class="text-foreground overflow-x-auto font-mono text-xs">{active.payload}</pre>
        </div>

        <div class="border-border bg-background border p-3">
            <div class="text-muted-foreground mb-2 font-mono text-[11px] uppercase">
                Rendered by SveltePurify
            </div>
            <div class="prose-v2 prose prose-sm dark:prose-invert max-w-none">
                <SveltePurify html={active.payload}>
                    {#snippet postHtml(len)}
                        <p class="text-muted-foreground mt-3 font-mono text-[11px]">
                            ✓ Safe DOM output ({len} chars, 0 scripts executed)
                        </p>
                    {/snippet}
                </SveltePurify>
            </div>
        </div>
    </div>
</div>
