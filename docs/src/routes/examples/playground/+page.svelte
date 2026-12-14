<script lang="ts">
    import {
        CodeReferenceV2,
        ExampleV2,
        type ExampleSection,
        formatSheetLabel,
        getBreadcrumbContext,
        getSeoContext
    } from '@humanspeak/docs-kit'
    import { Code, ShieldCheck, Sparkles } from '@lucide/svelte'
    import { demoCodeSample } from '#lib/demo-loaders.js'
    import { exampleSourceUrl } from '#lib/docs-config.js'
    import PlaygroundDemo from '#lib/examples/playground/demos/Default.svelte'

    const breadcrumbs = getBreadcrumbContext()
    const seo = getSeoContext()
    if (breadcrumbs) {
        breadcrumbs.breadcrumbs = [
            { title: 'Examples', href: '/examples' },
            { title: 'Interactive Playground' }
        ]
    }
    if (seo) {
        seo.title = 'Interactive Playground | Examples | Svelte Purify'
        seo.description =
            'Edit raw HTML live, test attack payloads, share via ?html= query parameters, and inspect sanitized DOMPurify output.'
        seo.ogTitle = 'Interactive Playground'
        seo.h1 = { title: 'Interactive Playground', mode: 'sr-only' }
        seo.ogTagline = 'Live side-by-side HTML editor and DOMPurify sanitizer preview'
        seo.ogFeatures = ['Live Editor', 'DOMPurify', 'URL Persistence', 'Length Telemetry']
        seo.ogSlug = 'examples-playground'
    }

    const sections: ExampleSection[] = [
        {
            figId: 'FIG-001',
            tag: 'PLAYGROUND',
            title: { prefix: 'live html ', accent: 'playground', end: '.' },
            description:
                'Edit raw HTML on the left and inspect the DOMPurify-sanitized output on the right. See [Get Started](/docs) for installation and setup.',
            snippet: defaultSection,
            codeSnippet: defaultCode,
            notes: defaultNotes,
            barCells: [
                { k: 'file', v: 'Default.svelte' },
                { k: 'policy', v: 'default DOMPurify' }
            ],
            sourceUrl: exampleSourceUrl('playground/demos/Default.svelte')
        }
    ]
</script>

{#snippet defaultSection()}
    <PlaygroundDemo />
{/snippet}

{#snippet defaultCode()}
    <CodeReferenceV2
        samples={[
            demoCodeSample(
                'playground/demos/Default.svelte',
                'playground-default',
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
                Edits re-sanitize reactively through DOMPurify on every keystroke — try typing
                <code>&lt;script&gt;</code> or <code>onerror=</code> attributes directly.
            </span>
        </li>
        <li>
            <Sparkles />
            <span>
                Pass <code>?html=...</code> in the URL to share preloaded test cases with your team.
            </span>
        </li>
        <li>
            <Code />
            <span>
                Read the <a href="/docs">Get Started guide</a> and
                <a href="/docs/api-reference">API Reference</a> for full prop details.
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
