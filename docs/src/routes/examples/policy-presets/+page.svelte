<script lang="ts">
    import {
        CodeReferenceV2,
        ExampleV2,
        type ExampleSection,
        formatSheetLabel,
        getBreadcrumbContext,
        getSeoContext
    } from '@humanspeak/docs-kit'
    import { Filter, ShieldCheck, SlidersHorizontal } from '@lucide/svelte'
    import { demoCodeSample } from '#lib/demo-loaders.js'
    import { exampleSourceUrl } from '#lib/docs-config.js'
    import PolicyPresetsDemo from '#lib/examples/policy-presets/demos/Default.svelte'

    const breadcrumbs = getBreadcrumbContext()
    const seo = getSeoContext()
    if (breadcrumbs) {
        breadcrumbs.breadcrumbs = [
            { title: 'Examples', href: '/examples' },
            { title: 'DOMPurify Policy Presets' }
        ]
    }
    if (seo) {
        seo.title = 'DOMPurify Policy Presets | Examples | Svelte Purify'
        seo.description =
            'Toggle ALLOWED_TAGS, ALLOWED_ATTR, FORBID_TAGS, and plain-text DOMPurify Config presets interactively in Svelte 5.'
        seo.ogTitle = 'DOMPurify Policy Presets'
        seo.h1 = { title: 'DOMPurify Policy Presets', mode: 'sr-only' }
        seo.ogTagline = 'Fine-grained HTML allowlists and tag filtering via DOMPurify Config'
        seo.ogFeatures = ['ALLOWED_TAGS', 'FORBID_TAGS', 'Plain Text Mode', 'Full Config']
        seo.ogSlug = 'examples-policy-presets'
    }

    const sections: ExampleSection[] = [
        {
            figId: 'FIG-001',
            tag: 'POLICIES',
            title: { prefix: 'tune ', accent: 'dompurify policies', end: '.' },
            description:
                'Switch between default sanitization, inline-only allowlists, `FORBID_TAGS`, and plain-text mode. Covered in [DOMPurify Options](/docs/dompurify-options).',
            snippet: defaultSection,
            codeSnippet: defaultCode,
            notes: defaultNotes,
            barCells: [
                { k: 'file', v: 'Default.svelte' },
                { k: 'presets', v: '4 policies' }
            ],
            sourceUrl: exampleSourceUrl('policy-presets/demos/Default.svelte')
        }
    ]
</script>

{#snippet defaultSection()}
    <PolicyPresetsDemo />
{/snippet}

{#snippet defaultCode()}
    <CodeReferenceV2
        samples={[
            demoCodeSample(
                'policy-presets/demos/Default.svelte',
                'policy-presets-default',
                'Default.svelte'
            )
        ]}
        columns={1}
    />
{/snippet}

{#snippet defaultNotes()}
    <ul>
        <li>
            <SlidersHorizontal />
            <span>
                Pass any DOMPurify <code>Config</code> object via the <code>options</code> prop — changes
                re-sanitize immediately.
            </span>
        </li>
        <li>
            <Filter />
            <span>
                Set <code>ALLOWED_TAGS: []</code> to extract clean plain text with zero HTML elements
                remaining.
            </span>
        </li>
        <li>
            <ShieldCheck />
            <span>
                Read the complete <a href="/docs/dompurify-options">DOMPurify Options guide</a> or
                compare with <a href="/compare/vs-sanitize-html">sanitize-html</a>.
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
