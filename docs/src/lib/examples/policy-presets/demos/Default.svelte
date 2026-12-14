<script lang="ts">
    import { SveltePurify, type Config } from '@humanspeak/svelte-purify'

    const SAMPLE_HTML = `<h4>Release Notes</h4>
<p>Shipped <strong>Svelte 5</strong> support with <em>runes</em> and <a href="https://purify.svelte.page" target="_blank" rel="noopener">live docs</a>.</p>
<p style="color: crimson">Inline styled paragraph with <code>code</code>.</p>`

    interface PolicyPreset {
        id: string
        label: string
        options: Config | undefined
    }

    const policies: PolicyPreset[] = [
        {
            id: 'default',
            label: 'Default DOMPurify',
            options: undefined
        },
        {
            id: 'strict-inline',
            label: 'ALLOWED_TAGS (inline)',
            options: {
                ALLOWED_TAGS: ['p', 'strong', 'em', 'code'],
                ALLOWED_ATTR: []
            }
        },
        {
            id: 'plain-text',
            label: 'Plain Text (ALLOWED_TAGS: [])',
            options: {
                ALLOWED_TAGS: []
            }
        },
        {
            id: 'forbid-strong',
            label: 'FORBID_TAGS + FORBID_ATTR',
            options: {
                FORBID_TAGS: ['strong', 'h4'],
                FORBID_ATTR: ['style']
            }
        }
    ]

    let selectedId = $state(policies[0].id)
    const selected = $derived(policies.find((p) => p.id === selectedId) ?? policies[0])
</script>

<div class="flex w-full flex-col gap-4 p-4">
    <div class="flex flex-wrap gap-2">
        {#each policies as policy (policy.id)}
            <button
                type="button"
                onclick={() => (selectedId = policy.id)}
                class="border px-3 py-1.5 font-mono text-xs transition-colors {selectedId ===
                policy.id
                    ? 'border-brand-500 bg-brand-500/15 text-foreground font-semibold'
                    : 'border-border bg-background text-muted-foreground hover:text-foreground'}"
            >
                {policy.label}
            </button>
        {/each}
    </div>

    <div class="grid gap-4 md:grid-cols-2">
        <div class="border-border bg-background border p-3">
            <div class="text-muted-foreground mb-2 font-mono text-[11px] uppercase">
                Active Config
            </div>
            <pre class="text-foreground overflow-x-auto font-mono text-xs">{selected.options
                    ? JSON.stringify(selected.options, null, 2)
                    : '// undefined (DOMPurify defaults)'}</pre>
        </div>

        <div class="border-border bg-background border p-3">
            <div class="text-muted-foreground mb-2 font-mono text-[11px] uppercase">
                Sanitized Preview
            </div>
            <div class="prose-v2 prose prose-sm dark:prose-invert max-w-none">
                <SveltePurify html={SAMPLE_HTML} options={selected.options} />
            </div>
        </div>
    </div>
</div>
