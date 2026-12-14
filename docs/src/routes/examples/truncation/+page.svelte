<script lang="ts">
    import {
        CodeReferenceV2,
        ExampleV2,
        type ExampleSection,
        formatSheetLabel,
        getBreadcrumbContext,
        getSeoContext
    } from '@humanspeak/docs-kit'
    import { AlignLeft, Scissors, Sparkles } from '@lucide/svelte'
    import { demoCodeSample } from '#lib/demo-loaders.js'
    import { exampleSourceUrl } from '#lib/docs-config.js'
    import TruncationDemo from '#lib/examples/truncation/demos/Default.svelte'

    const breadcrumbs = getBreadcrumbContext()
    const seo = getSeoContext()
    if (breadcrumbs) {
        breadcrumbs.breadcrumbs = [
            { title: 'Examples', href: '/examples' },
            { title: 'Length Truncation' }
        ]
    }
    if (seo) {
        seo.title = 'Length Truncation | Examples | Svelte Purify'
        seo.description =
            'Bound sanitized HTML output with maxLength and plain-text excerpts using @humanspeak/svelte-purify.'
        seo.ogTitle = 'Length Truncation'
        seo.h1 = { title: 'Length Truncation', mode: 'sr-only' }
        seo.ogTagline = 'Bound sanitized HTML previews cleanly with maxLength'
        seo.ogFeatures = ['maxLength Prop', 'Plain-Text Mode', 'postHtml Counter', 'Card Excerpts']
        seo.ogSlug = 'examples-truncation'
    }

    const sections: ExampleSection[] = [
        {
            figId: 'FIG-001',
            tag: 'TRUNCATION',
            title: { prefix: 'bound output with ', accent: 'maxLength', end: '.' },
            description:
                'Drag the slider to cap sanitized output length and compare rich HTML vs plain-text excerpts. See [Snippets & Truncation](/docs/snippets-and-truncation).',
            snippet: defaultSection,
            codeSnippet: defaultCode,
            notes: defaultNotes,
            barCells: [
                { k: 'file', v: 'Default.svelte' },
                { k: 'prop', v: 'maxLength' }
            ],
            sourceUrl: exampleSourceUrl('truncation/demos/Default.svelte')
        }
    ]
</script>

{#snippet defaultSection()}
    <TruncationDemo />
{/snippet}

{#snippet defaultCode()}
    <CodeReferenceV2
        samples={[
            demoCodeSample(
                'truncation/demos/Default.svelte',
                'truncation-default',
                'Default.svelte'
            )
        ]}
        columns={1}
    />
{/snippet}

{#snippet defaultNotes()}
    <ul>
        <li>
            <Scissors />
            <span>
                <code>maxLength</code> slices the sanitized HTML string after DOMPurify runs, so stripped
                scripts never consume your character budget.
            </span>
        </li>
        <li>
            <AlignLeft />
            <span>
                Combine <code>maxLength</code> with <code>ALLOWED_TAGS: []</code> when generating plain-text
                feed excerpts so truncation never lands mid-tag.
            </span>
        </li>
        <li>
            <Sparkles />
            <span>
                Read <a href="/docs/snippets-and-truncation">Snippets &amp; Truncation</a> for full guidance.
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
