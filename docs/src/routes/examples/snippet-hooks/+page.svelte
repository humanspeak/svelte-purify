<script lang="ts">
    import {
        CodeReferenceV2,
        ExampleV2,
        type ExampleSection,
        formatSheetLabel,
        getBreadcrumbContext,
        getSeoContext
    } from '@humanspeak/docs-kit'
    import { Code, Layers, Sparkles } from '@lucide/svelte'
    import { demoCodeSample } from '#lib/demo-loaders.js'
    import { exampleSourceUrl } from '#lib/docs-config.js'
    import SnippetHooksDemo from '#lib/examples/snippet-hooks/demos/Default.svelte'

    const breadcrumbs = getBreadcrumbContext()
    const seo = getSeoContext()
    if (breadcrumbs) {
        breadcrumbs.breadcrumbs = [
            { title: 'Examples', href: '/examples' },
            { title: 'preHtml & postHtml Snippets' }
        ]
    }
    if (seo) {
        seo.title = 'preHtml & postHtml Snippets | Examples | Svelte Purify'
        seo.description =
            'Render reactive before/after Svelte 5 snippets around sanitized HTML with preHtml and postHtml hooks.'
        seo.ogTitle = 'preHtml & postHtml Snippets'
        seo.h1 = { title: 'preHtml & postHtml Snippets', mode: 'sr-only' }
        seo.ogTagline = 'Svelte 5 {#snippet} hooks driven by sanitized HTML length'
        seo.ogFeatures = [
            'preHtml Snippet',
            'postHtml Snippet',
            'Empty-State Detection',
            'Svelte 5'
        ]
        seo.ogSlug = 'examples-snippet-hooks'
    }

    const sections: ExampleSection[] = [
        {
            figId: 'FIG-001',
            tag: 'SNIPPETS',
            title: { prefix: 'wrap output with ', accent: 'svelte 5 snippets', end: '.' },
            description:
                'Use `preHtml` and `postHtml` snippets to display sanitized length badges or empty-state fallbacks. Documented in [Snippets & Truncation](/docs/snippets-and-truncation).',
            snippet: defaultSection,
            codeSnippet: defaultCode,
            notes: defaultNotes,
            barCells: [
                { k: 'file', v: 'Default.svelte' },
                { k: 'props', v: 'preHtml · postHtml' }
            ],
            sourceUrl: exampleSourceUrl('snippet-hooks/demos/Default.svelte')
        }
    ]
</script>

{#snippet defaultSection()}
    <SnippetHooksDemo />
{/snippet}

{#snippet defaultCode()}
    <CodeReferenceV2
        samples={[
            demoCodeSample(
                'snippet-hooks/demos/Default.svelte',
                'snippet-hooks-default',
                'Default.svelte'
            )
        ]}
        columns={1}
    />
{/snippet}

{#snippet defaultNotes()}
    <ul>
        <li>
            <Layers />
            <span>
                Both <code>preHtml</code> and <code>postHtml</code> receive the full sanitized character
                count as a number.
            </span>
        </li>
        <li>
            <Sparkles />
            <span>
                Toggle the script-only payload to see how <code>length === 0</code> lets you render a
                clean fallback when DOMPurify strips everything.
            </span>
        </li>
        <li>
            <Code />
            <span>
                Read <a href="/docs/snippets-and-truncation">Snippets &amp; Truncation</a> and the
                <a href="/docs/api-reference">API Reference</a>.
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
