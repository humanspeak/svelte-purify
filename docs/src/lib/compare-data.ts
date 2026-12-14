import type { ComparisonOurs, Competitor } from '@humanspeak/docs-kit'

export const ours: ComparisonOurs = {
    name: 'Svelte Purify',
    npmPackage: '@humanspeak/svelte-purify',
    slug: 'svelte-purify',
    url: 'https://purify.svelte.page'
}

export interface CompareExampleLink {
    href: string
    label: string
}

export const exampleLinks: Record<string, CompareExampleLink> = {
    'vs-dompurify': {
        href: '/examples/xss-defense',
        label: 'live XSS defense example'
    },
    'vs-isomorphic-dompurify': {
        href: '/examples/playground',
        label: 'interactive sanitizer playground'
    },
    'vs-sanitize-html': {
        href: '/examples/policy-presets',
        label: 'DOMPurify policy presets example'
    },
    'vs-raw-html': {
        href: '/examples/xss-defense',
        label: 'live XSS attack stripping demo'
    }
}

export const competitors: Competitor[] = [
    {
        slug: 'vs-dompurify',
        name: 'dompurify',
        tagline: 'Declarative Svelte 5 component vs imperative DOMPurify wiring',
        description:
            'DOMPurify is the gold-standard HTML sanitizer under the hood of Svelte Purify. Compare dropping in <SveltePurify> against wiring DOMPurify, SSR guards, reactivity, truncation, and snippet wrappers yourself.',
        seoTitle: 'Svelte Purify vs DOMPurify — Declarative HTML Sanitization for Svelte 5',
        seoDescription:
            'Compare @humanspeak/svelte-purify against raw dompurify in Svelte 5 and SvelteKit: SSR safety, runes reactivity, maxLength truncation, snippet hooks, and zero boilerplate.',
        type: 'Sanitizer Engine',
        approach: 'Imperative JS API (browser DOM)',
        npm: 'dompurify',
        github: 'https://github.com/cure53/DOMPurify',
        website: 'https://github.com/cure53/DOMPurify',
        keywords: [
            'svelte dompurify',
            'svelte-purify vs dompurify',
            'svelte 5 html sanitizer',
            'dompurify sveltekit ssr'
        ],
        features: [
            { name: 'XSS Sanitization Engine', us: 'DOMPurify', them: 'DOMPurify' },
            { name: 'Declarative Svelte 5 Component', us: true, them: false },
            { name: 'SSR-Safe Without Server Crash', us: true, them: 'Manual guard' },
            { name: 'Reactive Runes Re-Sanitization', us: true, them: 'Manual $derived' },
            { name: 'Full DOMPurify Config Passthrough', us: true, them: true },
            { name: 'Built-in Output Truncation (maxLength)', us: true, them: false },
            { name: 'Before/After Snippet Hooks (preHtml/postHtml)', us: true, them: false },
            { name: 'TypeScript Props & Config Types', us: true, them: true },
            { name: 'Cloudflare Workers / Edge Compatible', us: true, them: 'Manual guard' }
        ],
        prosUs: [
            'Drop-in <SveltePurify {html} {options} /> component with zero manual window/onMount boilerplate',
            'Built-in Svelte 5 $derived reactivity, maxLength truncation, and preHtml/postHtml snippet hooks',
            'Enforces RETURN_DOM: false and RETURN_DOM_FRAGMENT: false so {@html} always gets a safe string'
        ],
        prosThem: [
            'Battle-tested cure53 sanitizer with active security maintenance and minimal footprint',
            'Direct access to DOMPurify.addHook(), RETURN_DOM, and custom Window instances',
            'Framework-agnostic — works identically in vanilla JS, React, Vue, or Svelte'
        ],
        consUs: [
            'Does not expose global DOMPurify.addHook() lifecycle callbacks directly on the component',
            'Renders sanitized HTML on client mount rather than during server-side HTML generation'
        ],
        consThem: [
            'Calling DOMPurify.sanitize() directly during SvelteKit SSR throws unless you manually guard window/onMount',
            'Every component repeats reactive $derived sanitization and {@html} lint suppressions',
            'No built-in truncation or reactive snippet hooks around sanitized output length'
        ],
        verdict:
            'Svelte Purify is built directly on DOMPurify — you get the exact same security guarantees and full Config passthrough, without repeating SSR guards, reactive wrappers, and {@html} boilerplate in every Svelte 5 component. Drop down to raw DOMPurify only when you need custom DOMPurify.addHook() lifecycle hooks or DOM node return values.'
    },
    {
        slug: 'vs-isomorphic-dompurify',
        name: 'isomorphic-dompurify',
        tagline: 'Zero-jsdom edge-safe rendering vs server-side jsdom sanitization',
        description:
            'isomorphic-dompurify bundles jsdom to run DOMPurify on Node servers. Compare its server-rendered output and heavy Node dependency footprint against Svelte Purify’s zero-jsdom, Cloudflare Workers-ready client-mount design.',
        seoTitle: 'Svelte Purify vs isomorphic-dompurify — Edge & SvelteKit SSR Comparison',
        seoDescription:
            'Compare @humanspeak/svelte-purify vs isomorphic-dompurify for SvelteKit and Cloudflare Workers: bundle size, edge runtime compatibility, SSR HTML output, and security.',
        type: 'Universal Wrapper',
        approach: 'DOMPurify + jsdom on server',
        npm: 'isomorphic-dompurify',
        github: 'https://github.com/kkomelin/isomorphic-dompurify',
        website: 'https://github.com/kkomelin/isomorphic-dompurify',
        keywords: [
            'svelte-purify vs isomorphic-dompurify',
            'isomorphic-dompurify cloudflare workers',
            'sveltekit dompurify edge',
            'dompurify without jsdom'
        ],
        features: [
            { name: 'XSS Sanitization Engine', us: 'DOMPurify', them: 'DOMPurify' },
            { name: 'Cloudflare Workers / Edge Compatible', us: true, them: false },
            { name: 'Zero jsdom Dependency', us: true, them: false },
            { name: 'Sanitizes HTML During Node SSR', us: false, them: true },
            { name: 'Declarative Svelte 5 Component', us: true, them: false },
            { name: 'Full DOMPurify Config Passthrough', us: true, them: true },
            { name: 'Built-in Truncation & Snippet Hooks', us: true, them: false },
            { name: 'Small Server Bundle Footprint', us: true, them: false }
        ],
        prosUs: [
            'Zero jsdom dependency — deploys cleanly to Cloudflare Workers, Cloudflare Pages, and Vercel Edge',
            'Minimal install size and zero server-side DOM allocation overhead',
            'Declarative Svelte 5 component with reactive options, maxLength, and snippet hooks'
        ],
        prosThem: [
            'Produces sanitized HTML directly inside server-rendered HTML responses on Node.js',
            'Drop-in identical API signature to browser DOMPurify on Node servers',
            'Useful when untrusted HTML must be indexed verbatim in initial SSR payloads'
        ],
        consUs: [
            'Sanitized markup appears after client mount rather than inside the raw SSR HTML string'
        ],
        consThem: [
            'Depends on jsdom on the server — heavy install/memory cost and incompatible with Cloudflare Workers and most edge runtimes',
            'Imperative JS function only; still requires manual Svelte 5 reactivity and {@html} boilerplate',
            'Higher cold-start latency in serverless Node functions due to jsdom initialization'
        ],
        verdict:
            'Choose Svelte Purify if you deploy SvelteKit to Cloudflare Workers, edge runtimes, or want zero jsdom overhead with a clean Svelte 5 component API. Choose isomorphic-dompurify (on Node.js) only when untrusted HTML must appear inside the raw SSR response before client hydration.'
    },
    {
        slug: 'vs-sanitize-html',
        name: 'sanitize-html',
        tagline: 'Browser DOMPurify security vs Node-oriented HTML parser',
        description:
            'sanitize-html parses and filters HTML in pure JavaScript with htmlparser2. Compare its bundle weight and custom allowlist API against Svelte Purify’s DOMPurify-backed Svelte 5 component.',
        seoTitle: 'Svelte Purify vs sanitize-html — Svelte 5 HTML Sanitizer Comparison',
        seoDescription:
            'Compare @humanspeak/svelte-purify vs sanitize-html in Svelte 5: DOMPurify mutation-XSS protection, client bundle size, config ergonomics, and SvelteKit support.',
        type: 'JS HTML Parser',
        approach: 'htmlparser2 allowlist rewriter',
        npm: 'sanitize-html',
        github: 'https://github.com/apostrophecms/sanitize-html',
        website: 'https://github.com/apostrophecms/sanitize-html',
        keywords: [
            'svelte-purify vs sanitize-html',
            'sanitize-html svelte',
            'dompurify vs sanitize-html',
            'svelte html sanitizer'
        ],
        features: [
            { name: 'Browser-Native DOM Parsing (mXSS Resistant)', us: true, them: false },
            { name: 'Tiny Client Bundle', us: true, them: false },
            { name: 'Runs on Server Without jsdom', us: false, them: true },
            { name: 'Declarative Svelte 5 Component', us: true, them: false },
            { name: 'Standard DOMPurify Config', us: true, them: false },
            { name: 'Output Truncation (maxLength)', us: true, them: false },
            { name: 'Svelte 5 Snippet Hooks', us: true, them: false },
            { name: 'Tag Transform Callbacks', us: 'Via DOMPurify', them: true }
        ],
        prosUs: [
            'Uses the browser’s native HTML5 DOM parser via DOMPurify for strong mutation-XSS protection',
            'Much smaller client-side bundle footprint than shipping htmlparser2 + postcss to browsers',
            'Built directly for Svelte 5 with runes reactivity, maxLength, and preHtml/postHtml snippets'
        ],
        prosThem: [
            'Pure-JS parser runs on Node.js and edge workers without jsdom for server-side API sanitization',
            'Rich tag transformation callbacks (e.g. rewriting tags or adding rel attributes during parsing)',
            'Mature project widely used in Node CMS backends'
        ],
        consUs: [
            'Client-mount sanitization only — not intended for sanitizing strings inside backend API routes'
        ],
        consThem: [
            'Significantly larger client-side bundle when shipped to the browser',
            'String-based htmlparser2 parsing does not share the browser’s real HTML5 parser, requiring extra care around mutation XSS (mXSS)',
            'No Svelte component, reactivity, or snippet integration'
        ],
        verdict:
            'Use sanitize-html inside backend API endpoints when you want to sanitize HTML before writing to a database. Use Svelte Purify in your Svelte 5 UI to keep client bundles small and sanitize with the browser’s real DOM parser via DOMPurify right before rendering.'
    },
    {
        slug: 'vs-raw-html',
        name: 'Raw {@html}',
        tagline: 'Sanitized rendering vs raw unescaped HTML injection in Svelte',
        description:
            'Svelte’s built-in {@html ...} tag injects strings directly into the DOM with zero sanitization. Compare the security risks of raw {@html} against dropping in <SveltePurify {html} />.',
        seoTitle: 'Svelte Purify vs Raw {@html} — Preventing XSS in Svelte 5',
        seoDescription:
            'Why raw {@html} in Svelte 5 is vulnerable to XSS attacks and how @humanspeak/svelte-purify adds automatic DOMPurify sanitization, policy control, and truncation.',
        type: 'Built-in Directive',
        approach: 'Direct innerHTML injection (unsanitized)',
        keywords: [
            'svelte @html xss',
            'svelte sanitize @html',
            'safe @html svelte 5',
            'prevent xss sveltekit'
        ],
        features: [
            { name: 'Strips <script> & Event Handlers (onerror)', us: true, them: false },
            { name: 'Blocks javascript: & Unsafe URLs', us: true, them: false },
            { name: 'Configurable Tag/Attribute Allowlists', us: true, them: false },
            { name: 'Zero Extra Dependencies', us: false, them: true },
            { name: 'Renders Static Build-Time HTML in SSR', us: false, them: true },
            { name: 'Built-in Length Truncation (maxLength)', us: true, them: false },
            { name: 'Reactive Length Snippet Hooks', us: true, them: false }
        ],
        prosUs: [
            'Automatic DOMPurify XSS protection for any user-supplied, CMS, API, or LLM-generated HTML',
            'Fine-grained allowlist/denylist control via DOMPurify Config plus maxLength and snippets',
            'Keeps eslint svelte/no-at-html-tags clean across your application components'
        ],
        prosThem: [
            'Zero bundle overhead and synchronous SSR output for completely trusted, build-time static HTML (such as Shiki syntax-highlighted code blocks)',
            'Built directly into Svelte with no package install required'
        ],
        consUs: [
            'Adds DOMPurify as a runtime dependency and mounts sanitized output on the client'
        ],
        consThem: [
            'Zero XSS protection — any user-supplied, CMS, API, or LLM-generated HTML can execute arbitrary JavaScript in your visitors’ browsers',
            'Triggers eslint svelte/no-at-html-tags warnings across the codebase',
            'No tag/attribute policy enforcement or safe output truncation'
        ],
        verdict:
            'Keep raw {@html} strictly for trusted, build-time HTML you generate yourself (like syntax highlighters). For any HTML coming from users, CMS editors, third-party APIs, or LLMs, replace {@html content} with <SveltePurify html={content} /> so DOMPurify strips XSS vectors automatically.'
    }
]

export const getCompetitor = (slug: string): Competitor | undefined =>
    competitors.find((c) => c.slug === slug)
