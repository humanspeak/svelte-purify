<script lang="ts">
    import { SveltePurify, type Config } from '@humanspeak/svelte-purify'

    const MIXED_HTML = `<article>
  <h4>User-Submitted Release Summary</h4>
  <p>Supports <code>@humanspeak/svelte-markdown</code> for Markdown and <strong>@humanspeak/svelte-purify</strong> when raw HTML blocks must be sanitized.</p>
  <img src="x" onerror="alert('blocked')" alt="" />
  <blockquote><p>Always sanitize untrusted HTML fragments with an explicit allowlist.</p></blockquote>
</article>`

    const options: Config = {
        USE_PROFILES: { html: true },
        ALLOWED_TAGS: ['article', 'h4', 'p', 'strong', 'em', 'code', 'blockquote', 'a'],
        ALLOWED_ATTR: ['href', 'title']
    }
</script>

<div class="grid w-full gap-4 p-4 md:grid-cols-2">
    <div class="border-border bg-background border p-3">
        <div class="text-muted-foreground mb-2 font-mono text-[11px] uppercase">
            HTML-Only Profile Policy
        </div>
        <pre class="text-foreground overflow-x-auto font-mono text-xs">{JSON.stringify(
                options,
                null,
                2
            )}</pre>
    </div>

    <div class="border-border bg-background border p-3">
        <div class="text-muted-foreground mb-2 font-mono text-[11px] uppercase">
            Sanitized Output
        </div>
        <div class="prose-v2 prose prose-sm dark:prose-invert max-w-none">
            <SveltePurify html={MIXED_HTML} {options} />
        </div>
    </div>
</div>
