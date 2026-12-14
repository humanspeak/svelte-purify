<script lang="ts">
    import {
        CodeReferenceV2,
        ExampleV2,
        type ExampleSection,
        formatSheetLabel,
        getBreadcrumbContext,
        getSeoContext
    } from '@humanspeak/docs-kit'
    import { BookOpen, ShieldCheck, Sparkles } from '@lucide/svelte'
    import { demoCodeSample } from '#lib/demo-loaders.js'
    import { exampleSourceUrl } from '#lib/docs-config.js'
    import MarkdownSanitizationDemo from '#lib/examples/markdown-sanitization/demos/Default.svelte'

    const breadcrumbs = getBreadcrumbContext()
    const seo = getSeoContext()
    if (breadcrumbs) {
        breadcrumbs.breadcrumbs = [
            { title: 'Examples', href: '/examples' },
            { title: 'Markdown + HTML Defense' }
        ]
    }
    if (seo) {
        seo.title = 'Markdown + HTML Defense | Examples | Svelte Purify'
        seo.description =
            'Combine strict HTML-only DOMPurify profiles with @humanspeak/svelte-markdown for defense-in-depth rendering.'
        seo.ogTitle = 'Markdown + HTML Defense'
        seo.h1 = { title: 'Markdown + HTML Defense', mode: 'sr-only' }
        seo.ogTagline = 'Defense-in-depth sanitization for mixed Markdown and HTML pipelines'
        seo.ogFeatures = ['USE_PROFILES', 'HTML Allowlist', 'Svelte Markdown', 'Defense-in-Depth']
        seo.ogSlug = 'examples-markdown-sanitization'
    }

    const sections: ExampleSection[] = [
        {
            figId: 'FIG-001',
            tag: 'MARKDOWN-DEFENSE',
            title: { prefix: 'defense-in-depth with ', accent: 'html profiles', end: '.' },
            description:
                'Enforce `USE_PROFILES: { html: true }` alongside an explicit tag allowlist for untrusted HTML fragments. See [Security & XSS Defense](/docs/security).',
            snippet: defaultSection,
            codeSnippet: defaultCode,
            notes: defaultNotes,
            barCells: [
                { k: 'file', v: 'Default.svelte' },
                { k: 'profile', v: 'html-only' }
            ],
            sourceUrl: exampleSourceUrl('markdown-sanitization/demos/Default.svelte')
        }
    ]
</script>

{#snippet defaultSection()}
    <MarkdownSanitizationDemo />
{/snippet}

{#snippet defaultCode()}
    <CodeReferenceV2
        samples={[
            demoCodeSample(
                'markdown-sanitization/demos/Default.svelte',
                'markdown-sanitization-default',
                'Default.svelte'
            )
        ]}
        columns={1}
    />
{/snippet}

{#snippet defaultNotes()}
    <ul>
        <li>
            <ShieldCheck />
            <span>
                Setting <code>USE_PROFILES: &#123; html: true &#125;</code> disables SVG and MathML when
                you only expect standard prose elements.
            </span>
        </li>
        <li>
            <BookOpen />
            <span>
                When your input starts as Markdown, use
                <a href="https://markdown.svelte.page" target="_blank" rel="noopener noreferrer">
                    @humanspeak/svelte-markdown
                </a>
                and read its
                <a
                    href="https://markdown.svelte.page/docs/advanced/security"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    security guide
                </a>.
            </span>
        </li>
        <li>
            <Sparkles />
            <span>
                Read <a href="/docs/security">Security &amp; XSS Defense</a> for full architectural recommendations.
            </span>
        </li>
    </ul>
{/snippet}

{#each sections as section, i (section.figId)}
    <ExampleV2
        figId={section.figId}
        tag={section.tag}
        title={section.title}
        description={section.description}
        mode={section.mode ?? 'live'}
        sheetLabel={formatSheetLabel(i, sections.length)}
        barCells={section.barCells}
        sourceUrl={section.sourceUrl}
        codeSnippet={section.codeSnippet}
        codeLabel="show code"
        notes={section.notes}
    >
        {@render section.snippet()}
    </ExampleV2>
{/each}
