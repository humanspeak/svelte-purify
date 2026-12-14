<script lang="ts">
    import {
        CodeReferenceV2,
        ExampleV2,
        type ExampleSection,
        formatSheetLabel,
        getBreadcrumbContext,
        getSeoContext
    } from '@humanspeak/docs-kit'
    import { Lock, ShieldAlert, ShieldCheck } from '@lucide/svelte'
    import { demoCodeSample } from '#lib/demo-loaders.js'
    import { exampleSourceUrl } from '#lib/docs-config.js'
    import XssDefenseDemo from '#lib/examples/xss-defense/demos/Default.svelte'

    const breadcrumbs = getBreadcrumbContext()
    const seo = getSeoContext()
    if (breadcrumbs) {
        breadcrumbs.breadcrumbs = [
            { title: 'Examples', href: '/examples' },
            { title: 'XSS Attack Stripping' }
        ]
    }
    if (seo) {
        seo.title = 'XSS Attack Stripping | Examples | Svelte Purify'
        seo.description =
            'Test live <script>, img onerror, javascript: URL, and SVG onload XSS attack vectors against @humanspeak/svelte-purify.'
        seo.ogTitle = 'XSS Attack Stripping'
        seo.h1 = { title: 'XSS Attack Stripping', mode: 'sr-only' }
        seo.ogTagline = 'Watch DOMPurify neutralize real XSS vectors in Svelte 5'
        seo.ogFeatures = ['Script Stripping', 'onerror Removed', 'javascript: Blocked', 'Safe SVG']
        seo.ogSlug = 'examples-xss-defense'
    }

    const sections: ExampleSection[] = [
        {
            figId: 'FIG-001',
            tag: 'XSS-DEFENSE',
            title: { prefix: 'neutralize ', accent: 'xss payloads', end: '.' },
            description:
                'Select real XSS vectors — script tags, inline event handlers, `javascript:` URLs, and SVG `onload` — and see [Security & XSS Defense](/docs/security) in action.',
            snippet: defaultSection,
            codeSnippet: defaultCode,
            notes: defaultNotes,
            barCells: [
                { k: 'file', v: 'Default.svelte' },
                { k: 'vectors', v: '4 live presets' }
            ],
            sourceUrl: exampleSourceUrl('xss-defense/demos/Default.svelte')
        }
    ]
</script>

{#snippet defaultSection()}
    <XssDefenseDemo />
{/snippet}

{#snippet defaultCode()}
    <CodeReferenceV2
        samples={[
            demoCodeSample(
                'xss-defense/demos/Default.svelte',
                'xss-defense-default',
                'Default.svelte'
            )
        ]}
        columns={1}
    />
{/snippet}

{#snippet defaultNotes()}
    <ul>
        <li>
            <ShieldAlert />
            <span>
                Unlike raw <code>&#123;@html&#125;</code>, every attack vector is parsed by the
                browser DOM and stripped before insertion.
            </span>
        </li>
        <li>
            <ShieldCheck />
            <span>
                Safe sibling markup (like <code>&lt;strong&gt;</code> and <code>https://</code>
                links) stays intact while dangerous attributes and schemes disappear.
            </span>
        </li>
        <li>
            <Lock />
            <span>
                Learn about CSP layering in <a href="/docs/security">Security &amp; XSS Defense</a>
                or compare against <a href="/compare/vs-raw-html">raw &#123;@html&#125;</a>.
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
