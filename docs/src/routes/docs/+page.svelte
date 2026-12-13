<script lang="ts">
    import { asset, resolve } from '$app/paths'
    import MainContainer from '#lib/components/MainContainer.svelte'
    import { Button } from '#lib/shadcn/components/ui/button/index.js'
    import * as Card from '#lib/shadcn/components/ui/card/index.js'
    import { Separator } from '#lib/shadcn/components/ui/separator/index.js'
    import * as Table from '#lib/shadcn/components/ui/table/index.js'
    import {
        ArrowLeft,
        ArrowRight,
        BookOpen,
        Code,
        ExternalLink,
        FileText,
        Layers,
        Lock,
        ShieldCheck,
        Sliders
    } from '@lucide/svelte'

    const installCode = `pnpm add @humanspeak/svelte-purify
# or
npm install @humanspeak/svelte-purify
# or
yarn add @humanspeak/svelte-purify`

    const exportsCode = `import { SveltePurify, type Config } from '@humanspeak/svelte-purify'`

    const closeScript = '</' + 'script>'

    const quickStartCode = `<script lang="ts">
    import { SveltePurify } from '@humanspeak/svelte-purify'

    let html = $state(
        '<p>Hello <strong>world</strong><script>alert(1)${closeScript}<a href="javascript:alert(1)">click</a></p>'
    )
${closeScript}

<SveltePurify {html} />`

    const optionsCode = `<script lang="ts">
    import { SveltePurify, type Config } from '@humanspeak/svelte-purify'

    const html = '<p onclick="evil()">Safe <strong>text</strong> and <a href="javascript:alert(1)" title="link">link</a></p>'

    const options: Config = {
        ALLOWED_TAGS: ['p', 'strong', 'a'],
        ALLOWED_ATTR: ['href', 'title']
    }
${closeScript}

<SveltePurify {html} {options} />`

    const forbidAddCode = `<!-- Remove a specific tag from the default allowlist -->
<SveltePurify
    html="<p>Hello <strong>world</strong></p>"
    options={{ FORBID_TAGS: ['strong'] }}
/>

<!-- Opt an extra tag back in (audit attributes carefully) -->
<SveltePurify
    html='<iframe src="about:blank"></iframe>'
    options={{ ADD_TAGS: ['iframe'] }}
/>`

    const hooksCode = `<script lang="ts">
    import { SveltePurify } from '@humanspeak/svelte-purify'

    const html = '<p><strong>Hello</strong> world from user-generated content.</p>'
    const maxLength = 120
${closeScript}

<SveltePurify {html} {maxLength}>
    {#snippet preHtml(sanitizedLength)}
        <div class="text-muted-foreground mb-2 text-xs">
            Sanitized length: {sanitizedLength} characters
        </div>
    {/snippet}

    {#snippet postHtml(sanitizedLength)}
        {#if sanitizedLength > maxLength}
            <p class="text-muted-foreground mt-2 text-xs">
                Truncated to {maxLength} characters.
            </p>
        {/if}
    {/snippet}
</SveltePurify>`

    const policyPatternsCode = `import type { Config } from '@humanspeak/svelte-purify'

// 1. Strict inline formatting only (comments, bios, chat messages)
export const inlineOnlyPolicy: Config = {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'code', 'a'],
    ALLOWED_ATTR: ['href', 'title']
}

// 2. Rich content without inline styles or embedded media
export const richArticlePolicy: Config = {
    FORBID_TAGS: ['style', 'iframe', 'object', 'embed', 'form'],
    FORBID_ATTR: ['style'],
    ALLOW_DATA_ATTR: false
}`

    const propsReference = [
        {
            name: 'html',
            type: 'string',
            required: 'Yes',
            description:
                'Raw HTML string to sanitize via DOMPurify and render reactively when updated.'
        },
        {
            name: 'options',
            type: 'Config (dompurify)',
            required: 'No',
            description:
                'Any DOMPurify Config object passed directly to DOMPurify.sanitize. RETURN_DOM and RETURN_DOM_FRAGMENT are always forced to false so output stays a string.'
        },
        {
            name: 'maxLength',
            type: 'number',
            required: 'No',
            description:
                'When truthy, slices the sanitized HTML string to at most maxLength characters before rendering.'
        },
        {
            name: 'preHtml',
            type: 'Snippet<[number]>',
            required: 'No',
            description:
                'Svelte 5 snippet rendered immediately before the sanitized HTML; receives the full sanitized HTML string length.'
        },
        {
            name: 'postHtml',
            type: 'Snippet<[number]>',
            required: 'No',
            description:
                'Svelte 5 snippet rendered immediately after the sanitized HTML; receives the full sanitized HTML string length.'
        }
    ]
</script>

<svelte:head>
    <title>Documentation · Svelte Purify (@humanspeak/svelte-purify)</title>
    <meta
        name="description"
        content="Complete documentation for @humanspeak/svelte-purify: installation, Svelte 5 usage, DOMPurify options, preHtml/postHtml snippet hooks, policy patterns, and XSS security best practices."
    />
    <meta property="og:title" content="Documentation · Svelte Purify" />
    <meta
        property="og:description"
        content="Installation, Svelte 5 quick start, DOMPurify Config options, snippet render hooks, and XSS security best practices for @humanspeak/svelte-purify."
    />
    <meta name="twitter:title" content="Documentation · Svelte Purify" />
    <meta
        name="twitter:description"
        content="Installation, Svelte 5 quick start, DOMPurify Config options, snippet render hooks, and XSS security best practices for @humanspeak/svelte-purify."
    />
    <link rel="canonical" href="https://purify.svelte.page/docs" />
    <script type="application/ld+json">
        {
            "@context": "https://schema.org",
            "@type": "TechArticle",
            "headline": "Svelte Purify Documentation",
            "description": "Complete documentation for @humanspeak/svelte-purify: installation, Svelte 5 usage, DOMPurify configuration, snippet hooks, policy patterns, and XSS security best practices.",
            "url": "https://purify.svelte.page/docs",
            "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": "https://purify.svelte.page/docs"
            },
            "author": {
                "@type": "Organization",
                "name": "Humanspeak, Inc.",
                "url": "https://humanspeak.com"
            },
            "publisher": {
                "@type": "Organization",
                "name": "Humanspeak, Inc.",
                "url": "https://humanspeak.com"
            },
            "about": {
                "@type": "SoftwareApplication",
                "name": "Svelte Purify",
                "url": "https://purify.svelte.page"
            },
            "proficiencyLevel": "Beginner",
            "dependencies": "Svelte 5, DOMPurify"
        }
    </script>
    <script type="application/ld+json">
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Svelte Purify",
                    "item": "https://purify.svelte.page/"
                },
                {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Documentation",
                    "item": "https://purify.svelte.page/docs"
                }
            ]
        }
    </script>
</svelte:head>

<MainContainer>
    <article class="mx-auto max-w-4xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
        <!-- Hero / Header -->
        <header class="space-y-4">
            <div class="text-muted-foreground flex items-center gap-2 text-sm">
                <a href={resolve('/')} class="hover:text-foreground inline-flex items-center gap-1">
                    <ArrowLeft class="size-3.5" />
                    Playground
                </a>
                <span>/</span>
                <span class="text-foreground font-medium">Documentation</span>
            </div>

            <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div class="space-y-2">
                    <h1 class="text-3xl font-extrabold tracking-tight sm:text-4xl">
                        Svelte Purify Documentation
                    </h1>
                    <p class="text-muted-foreground max-w-2xl text-base leading-relaxed">
                        Safe HTML sanitization and rendering for Svelte 5 powered by
                        <a
                            href="https://github.com/cure53/DOMPurify"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="text-foreground underline underline-offset-4 hover:opacity-80"
                        >
                            DOMPurify
                        </a>. Reactive via runes, SSR-safe by default, and fully typed with
                        TypeScript.
                    </p>
                </div>
                <Button href={resolve('/')} class="shrink-0">
                    <ShieldCheck class="size-4" />
                    Interactive HTML Sanitization Playground
                </Button>
            </div>

            <nav aria-label="On this page" class="flex flex-wrap gap-2 pt-2 text-xs font-medium">
                <a
                    href="#installation"
                    class="bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-md px-2.5 py-1 transition-colors"
                >
                    Installation
                </a>
                <a
                    href="#quick-start"
                    class="bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-md px-2.5 py-1 transition-colors"
                >
                    Quick Start
                </a>
                <a
                    href="#props-and-options"
                    class="bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-md px-2.5 py-1 transition-colors"
                >
                    Props &amp; DOMPurify Config
                </a>
                <a
                    href="#hooks-and-policies"
                    class="bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-md px-2.5 py-1 transition-colors"
                >
                    Hooks &amp; Policy Patterns
                </a>
                <a
                    href="#security"
                    class="bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-md px-2.5 py-1 transition-colors"
                >
                    Security Best Practices
                </a>
                <a
                    href="#related-libraries"
                    class="bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-md px-2.5 py-1 transition-colors"
                >
                    Related Libraries
                </a>
            </nav>
        </header>

        <Separator />

        <!-- Installation -->
        <section id="installation" class="scroll-mt-8 space-y-4">
            <div class="flex items-center gap-2">
                <Code class="text-primary size-5" />
                <h2 class="text-2xl font-bold tracking-tight">Installation</h2>
            </div>
            <p class="text-muted-foreground leading-relaxed">
                Install <code class="bg-muted rounded px-1.5 py-0.5 font-mono text-sm">
                    @humanspeak/svelte-purify
                </code>
                with your preferred package manager. Requires Svelte 5 (<code
                    class="bg-muted rounded px-1.5 py-0.5 font-mono text-sm"
                >
                    svelte &gt;= 5.0.0
                </code>).
            </p>
            <Card.Root>
                <Card.Content class="p-4">
                    <pre class="overflow-x-auto font-mono text-sm leading-relaxed"><code
                            >{installCode}</code
                        ></pre>
                </Card.Content>
            </Card.Root>
            <p class="text-muted-foreground text-sm leading-relaxed">
                The package exports the <code
                    class="bg-muted rounded px-1.5 py-0.5 font-mono text-xs"
                >
                    SveltePurify
                </code>
                component along with the DOMPurify
                <code class="bg-muted rounded px-1.5 py-0.5 font-mono text-xs">Config</code> type:
            </p>
            <Card.Root>
                <Card.Content class="p-4">
                    <pre class="overflow-x-auto font-mono text-sm leading-relaxed"><code
                            >{exportsCode}</code
                        ></pre>
                </Card.Content>
            </Card.Root>
        </section>

        <!-- Quick Start -->
        <section id="quick-start" class="scroll-mt-8 space-y-4">
            <div class="flex items-center gap-2">
                <BookOpen class="text-primary size-5" />
                <h2 class="text-2xl font-bold tracking-tight">Quick Start</h2>
            </div>
            <p class="text-muted-foreground leading-relaxed">
                Pass untrusted HTML via the <code
                    class="bg-muted rounded px-1.5 py-0.5 font-mono text-sm"
                >
                    html
                </code>
                prop. Dangerous tags (<code
                    class="bg-muted rounded px-1.5 py-0.5 font-mono text-sm"
                >
                    &lt;script&gt;
                </code>), inline event handlers (<code
                    class="bg-muted rounded px-1.5 py-0.5 font-mono text-sm"
                >
                    onerror
                </code>,
                <code class="bg-muted rounded px-1.5 py-0.5 font-mono text-sm">onclick</code>), and
                <code class="bg-muted rounded px-1.5 py-0.5 font-mono text-sm">javascript:</code>
                URLs are stripped automatically. Updates to
                <code class="bg-muted rounded px-1.5 py-0.5 font-mono text-sm">html</code> or
                <code class="bg-muted rounded px-1.5 py-0.5 font-mono text-sm">options</code> re-sanitize
                reactively using Svelte 5 runes.
            </p>
            <Card.Root>
                <Card.Content class="p-4">
                    <pre class="overflow-x-auto font-mono text-sm leading-relaxed"><code
                            >{quickStartCode}</code
                        ></pre>
                </Card.Content>
            </Card.Root>
        </section>

        <!-- Props & DOMPurify Configuration -->
        <section id="props-and-options" class="scroll-mt-8 space-y-4">
            <div class="flex items-center gap-2">
                <Sliders class="text-primary size-5" />
                <h2 class="text-2xl font-bold tracking-tight">
                    Props &amp; DOMPurify Configuration
                </h2>
            </div>
            <p class="text-muted-foreground leading-relaxed">
                <code class="bg-muted rounded px-1.5 py-0.5 font-mono text-sm">SveltePurify</code>
                exposes a minimal, strongly typed API and forwards the full DOMPurify configuration through
                <code class="bg-muted rounded px-1.5 py-0.5 font-mono text-sm">options</code>.
            </p>
            <Card.Root>
                <Card.Content class="p-0">
                    <Table.Root>
                        <Table.Header>
                            <Table.Row>
                                <Table.Head class="w-[140px]">Prop</Table.Head>
                                <Table.Head class="w-[190px]">Type</Table.Head>
                                <Table.Head class="w-[90px]">Required</Table.Head>
                                <Table.Head>Description</Table.Head>
                            </Table.Row>
                        </Table.Header>
                        <Table.Body>
                            {#each propsReference as prop (prop.name)}
                                <Table.Row>
                                    <Table.Cell class="font-mono text-sm font-medium">
                                        {prop.name}
                                    </Table.Cell>
                                    <Table.Cell class="text-muted-foreground font-mono text-xs">
                                        {prop.type}
                                    </Table.Cell>
                                    <Table.Cell class="text-sm">{prop.required}</Table.Cell>
                                    <Table.Cell
                                        class="text-muted-foreground text-sm leading-relaxed"
                                    >
                                        {prop.description}
                                    </Table.Cell>
                                </Table.Row>
                            {/each}
                        </Table.Body>
                    </Table.Root>
                </Card.Content>
            </Card.Root>

            <div class="space-y-3 pt-2">
                <h3 class="text-lg font-semibold">Customizing DOMPurify Options</h3>
                <p class="text-muted-foreground text-sm leading-relaxed">
                    Pass any <code class="bg-muted rounded px-1.5 py-0.5 font-mono text-xs">
                        dompurify
                    </code>
                    <code class="bg-muted rounded px-1.5 py-0.5 font-mono text-xs">Config</code>
                    object to tailor which tags and attributes are permitted. Because the component renders
                    sanitized HTML strings,
                    <code class="bg-muted rounded px-1.5 py-0.5 font-mono text-xs">RETURN_DOM</code>
                    and
                    <code class="bg-muted rounded px-1.5 py-0.5 font-mono text-xs">
                        RETURN_DOM_FRAGMENT
                    </code>
                    are always forced to
                    <code class="bg-muted rounded px-1.5 py-0.5 font-mono text-xs">false</code>.
                </p>
                <Card.Root>
                    <Card.Content class="p-4">
                        <pre class="overflow-x-auto font-mono text-sm leading-relaxed"><code
                                >{optionsCode}</code
                            ></pre>
                    </Card.Content>
                </Card.Root>
                <Card.Root>
                    <Card.Content class="p-4">
                        <pre class="overflow-x-auto font-mono text-sm leading-relaxed"><code
                                >{forbidAddCode}</code
                            ></pre>
                    </Card.Content>
                </Card.Root>
            </div>
        </section>

        <!-- Hooks & Policy Patterns -->
        <section id="hooks-and-policies" class="scroll-mt-8 space-y-4">
            <div class="flex items-center gap-2">
                <Layers class="text-primary size-5" />
                <h2 class="text-2xl font-bold tracking-tight">Hooks &amp; Policy Patterns</h2>
            </div>
            <p class="text-muted-foreground leading-relaxed">
                Use the <code class="bg-muted rounded px-1.5 py-0.5 font-mono text-sm">
                    preHtml
                </code>
                and <code class="bg-muted rounded px-1.5 py-0.5 font-mono text-sm">postHtml</code>
                Svelte 5 snippets to render UI around the sanitized HTML. Both snippets receive the full
                sanitized HTML string length (before
                <code class="bg-muted rounded px-1.5 py-0.5 font-mono text-sm">maxLength</code>
                truncation), making it straightforward to display metadata or truncation notices.
            </p>
            <Card.Root>
                <Card.Content class="p-4">
                    <pre class="overflow-x-auto font-mono text-sm leading-relaxed"><code
                            >{hooksCode}</code
                        ></pre>
                </Card.Content>
            </Card.Root>

            <div class="space-y-3 pt-2">
                <h3 class="text-lg font-semibold">Reusable Sanitization Policies</h3>
                <p class="text-muted-foreground text-sm leading-relaxed">
                    Define typed <code class="bg-muted rounded px-1.5 py-0.5 font-mono text-xs">
                        Config
                    </code> presets in a shared module so every surface in your app enforces consistent
                    allowlists:
                </p>
                <Card.Root>
                    <Card.Content class="p-4">
                        <pre class="overflow-x-auto font-mono text-sm leading-relaxed"><code
                                >{policyPatternsCode}</code
                            ></pre>
                    </Card.Content>
                </Card.Root>
            </div>
        </section>

        <!-- Security Best Practices -->
        <section id="security" class="scroll-mt-8 space-y-4">
            <div class="flex items-center gap-2">
                <Lock class="text-primary size-5" />
                <h2 class="text-2xl font-bold tracking-tight">Security Best Practices</h2>
            </div>

            <div class="grid gap-4 sm:grid-cols-2">
                <Card.Root>
                    <Card.Header>
                        <Card.Title class="text-base">SSR &amp; Edge Safety</Card.Title>
                    </Card.Header>
                    <Card.Content class="text-muted-foreground text-sm leading-relaxed">
                        <code class="bg-muted rounded px-1 py-0.5 font-mono text-xs">
                            SveltePurify
                        </code>
                        guards browser access (<code
                            class="bg-muted rounded px-1 py-0.5 font-mono text-xs"
                        >
                            typeof window !== 'undefined'
                        </code>) and waits for
                        <code class="bg-muted rounded px-1 py-0.5 font-mono text-xs">onMount</code> before
                        rendering sanitized HTML, so SvelteKit SSR and edge runtimes like Cloudflare Workers
                        never throw or leak unsanitized markup.
                    </Card.Content>
                </Card.Root>

                <Card.Root>
                    <Card.Header>
                        <Card.Title class="text-base">Prefer Strict Allowlists</Card.Title>
                    </Card.Header>
                    <Card.Content class="text-muted-foreground text-sm leading-relaxed">
                        When handling untrusted comments, emails, or rich text, define an explicit
                        <code class="bg-muted rounded px-1 py-0.5 font-mono text-xs">
                            ALLOWED_TAGS
                        </code>
                        and
                        <code class="bg-muted rounded px-1 py-0.5 font-mono text-xs">
                            ALLOWED_ATTR
                        </code>
                        list. Avoid expanding
                        <code class="bg-muted rounded px-1 py-0.5 font-mono text-xs">ADD_TAGS</code>
                        with
                        <code class="bg-muted rounded px-1 py-0.5 font-mono text-xs">iframe</code> unless
                        strictly sandboxed.
                    </Card.Content>
                </Card.Root>

                <Card.Root>
                    <Card.Header>
                        <Card.Title class="text-base">Never Mix Raw {'{@html}'}</Card.Title>
                    </Card.Header>
                    <Card.Content class="text-muted-foreground text-sm leading-relaxed">
                        Keep all untrusted HTML routed through
                        <code class="bg-muted rounded px-1 py-0.5 font-mono text-xs">
                            &lt;SveltePurify /&gt;
                        </code>
                        rather than raw
                        <code class="bg-muted rounded px-1 py-0.5 font-mono text-xs">
                            {'{@html}'}
                        </code>
                        directives, and pair sanitization with a Content Security Policy (CSP) for defense
                        in depth.
                    </Card.Content>
                </Card.Root>

                <Card.Root class="border-primary/30">
                    <Card.Header>
                        <Card.Title class="text-base">Sanitizing Rendered Markdown</Card.Title>
                    </Card.Header>
                    <Card.Content class="text-muted-foreground space-y-2 text-sm leading-relaxed">
                        <p>
                            Rendering user-authored Markdown introduces raw HTML and URL-scheme
                            risks alongside Markdown syntax. If you pair HTML sanitization with
                            Markdown rendering, read the
                            <a
                                href="https://markdown.svelte.page/docs/advanced/security"
                                target="_blank"
                                rel="noopener noreferrer"
                                class="text-foreground inline-flex items-center gap-1 font-medium underline underline-offset-4 hover:opacity-80"
                            >
                                Svelte Markdown Security Guide
                                <ExternalLink class="size-3" />
                            </a>
                            for allow/deny renderer controls and safe Markdown pipelines.
                        </p>
                    </Card.Content>
                </Card.Root>
            </div>
        </section>

        <!-- Related Humanspeak Libraries -->
        <section id="related-libraries" class="scroll-mt-8 space-y-4">
            <div class="flex items-center gap-2">
                <FileText class="text-primary size-5" />
                <h2 class="text-2xl font-bold tracking-tight">Related Humanspeak Libraries</h2>
            </div>
            <p class="text-muted-foreground leading-relaxed">
                <code class="bg-muted rounded px-1.5 py-0.5 font-mono text-sm">
                    @humanspeak/svelte-purify
                </code> is part of Humanspeak's MIT-licensed suite of runes-native Svelte 5 libraries.
            </p>
            <div class="grid gap-4 sm:grid-cols-3">
                <Card.Root class="flex flex-col justify-between">
                    <Card.Header>
                        <Card.Title class="text-base">svelte.page</Card.Title>
                        <Card.Description>
                            Explore all 10 production-ready Humanspeak Svelte 5 libraries — motion,
                            markdown, tables, virtual lists, diff, chat, and more.
                        </Card.Description>
                    </Card.Header>
                    <Card.Footer>
                        <Button
                            variant="outline"
                            size="sm"
                            href="https://svelte.page"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="w-full"
                        >
                            All Svelte Libraries
                            <ExternalLink class="size-3.5" />
                        </Button>
                    </Card.Footer>
                </Card.Root>

                <Card.Root class="flex flex-col justify-between">
                    <Card.Header>
                        <Card.Title class="text-base">Svelte Markdown</Card.Title>
                        <Card.Description>
                            Runtime Svelte 5 Markdown renderer with snippet overrides, token
                            caching, and 84 HTML tag renderers with allow/deny controls.
                        </Card.Description>
                    </Card.Header>
                    <Card.Footer>
                        <Button
                            variant="outline"
                            size="sm"
                            href="https://markdown.svelte.page"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="w-full"
                        >
                            markdown.svelte.page
                            <ExternalLink class="size-3.5" />
                        </Button>
                    </Card.Footer>
                </Card.Root>

                <Card.Root class="flex flex-col justify-between">
                    <Card.Header>
                        <Card.Title class="text-base">LLM Reference</Card.Title>
                        <Card.Description>
                            Machine-readable Markdown summary of the Svelte Purify API, props, and
                            security policies for AI coding assistants.
                        </Card.Description>
                    </Card.Header>
                    <Card.Footer>
                        <Button variant="outline" size="sm" href={asset('llms.txt')} class="w-full">
                            View /llms.txt
                            <ArrowRight class="size-3.5" />
                        </Button>
                    </Card.Footer>
                </Card.Root>
            </div>
        </section>

        <!-- Bottom CTA back to interactive playground -->
        <Card.Root class="bg-muted/40">
            <Card.Content
                class="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center"
            >
                <div class="space-y-1">
                    <h2 class="text-lg font-semibold">Test HTML payloads live</h2>
                    <p class="text-muted-foreground text-sm">
                        Try stripping scripts, iframes, and unsafe attributes in real time in the
                        side-by-side DOMPurify editor.
                    </p>
                </div>
                <Button href={resolve('/')} class="shrink-0">
                    Open Interactive HTML Sanitization Playground
                    <ArrowRight class="size-4" />
                </Button>
            </Card.Content>
        </Card.Root>
    </article>
</MainContainer>
