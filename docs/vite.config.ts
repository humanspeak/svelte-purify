import { rehypeKeepCase } from '@humanspeak/docs-kit/mdsvex'
import {
    demoManifestPlugin,
    docMirrorsPlugin,
    exampleMirrorsPlugin,
    indexNowPlugin,
    llmsFullPlugin,
    llmsPlugin,
    sitemapManifestPlugin,
    socialCardsPlugin
} from '@humanspeak/docs-kit/vite'
import { svelteMotionOptimize } from '@humanspeak/svelte-motion/vite'
import adapter from '@sveltejs/adapter-cloudflare'
import { sveltekit } from '@sveltejs/kit/vite'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import GithubSlugger from 'github-slugger'
import { mdsvex } from 'mdsvex'
import { createHighlighter } from 'shiki'
import { defineConfig } from 'vitest/config'

import { competitors, ours } from './src/lib/compare-data'
import { docsConfig } from './src/lib/docs-config'

const compareSocialFeatures = [
    'Feature Comparison',
    'Pros & Cons',
    'Security Tradeoffs',
    'Honest Verdict'
]

// Unique IndexNow verification key for purify.svelte.page (`static/<key>.txt`).
const indexNowKey = '7c2f9b4e-8d31-4a5f-9e62-1b8d4c0a3e7f'

const highlighter = await createHighlighter({
    themes: ['github-light', 'one-dark-pro'],
    langs: ['javascript', 'typescript', 'svelte', 'html', 'css', 'json', 'bash', 'shell']
})

type HastNode = {
    type?: string
    tagName?: string
    value?: string
    properties?: Record<string, unknown>
    children?: HastNode[]
}

const HEADING_TAGS = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])

function extractNodeText(node: HastNode): string {
    if (node.type === 'text' && typeof node.value === 'string') return node.value
    if (!Array.isArray(node.children)) return ''
    return node.children.map(extractNodeText).join('')
}

function rehypeHeadingIds() {
    return (tree: HastNode) => {
        const slugger = new GithubSlugger()
        const visit = (node: HastNode) => {
            if (node.type === 'element' && node.tagName && HEADING_TAGS.has(node.tagName)) {
                node.properties ??= {}
                if (!node.properties.id) {
                    const text = extractNodeText(node).trim()
                    if (text) node.properties.id = slugger.slug(text)
                }
            }
            if (Array.isArray(node.children)) {
                for (const child of node.children) visit(child)
            }
        }
        visit(tree)
    }
}

export default defineConfig({
    plugins: [
        sitemapManifestPlugin({
            blogDir: false,
            extraPages: competitors.map((competitor) => ({
                route: `/compare/${competitor.slug}`,
                source: 'src/lib/compare-data.ts'
            }))
        }),
        demoManifestPlugin({ split: true }),
        process.env.VITEST !== 'true' && docMirrorsPlugin({ siteUrl: docsConfig.url }),
        exampleMirrorsPlugin({
            siteUrl: docsConfig.url,
            sourceBaseUrl: 'https://github.com/humanspeak/svelte-purify/blob/main/docs'
        }),
        llmsPlugin({
            siteUrl: docsConfig.url,
            pkgName: docsConfig.name,
            description: docsConfig.description,
            prepend: 'llms-positioning.md',
            comparisons: { ours, competitors }
        }),
        process.env.VITEST !== 'true' &&
            llmsFullPlugin({
                siteUrl: docsConfig.url,
                pkgName: docsConfig.name,
                prepend: 'llms-positioning.md'
            }),
        socialCardsPlugin({
            npmPackage: docsConfig.npmPackage,
            defaultTitle: docsConfig.name,
            defaultDescription:
                'Safe HTML rendering for Svelte 5 powered by DOMPurify — XSS defense, full Config passthrough, truncation, and snippet hooks.',
            defaultFeatures: docsConfig.defaultFeatures,
            extraPages: [
                {
                    ogSlug: 'blog',
                    ogTitle: 'Svelte Purify Blog',
                    ogTagline: 'XSS defense and safe HTML patterns for Svelte 5.',
                    ogFeatures: ['Svelte 5', 'DOMPurify', 'XSS Defense', 'SSR-Safe']
                },
                {
                    ogSlug: 'blog-safely-rendering-html-in-svelte-5',
                    ogTitle: 'Safely Rendering HTML in Svelte 5',
                    ogTagline: 'Replace raw {@html} with DOMPurify sanitization in SvelteKit.',
                    ogFeatures: ['Svelte 5', 'XSS Defense', 'DOMPurify', 'Edge-Safe']
                },
                {
                    ogSlug: 'compare',
                    ogTitle: `${docsConfig.name} vs Alternatives`,
                    ogTagline: 'Honest, side-by-side HTML sanitizer comparisons.',
                    ogFeatures: compareSocialFeatures
                },
                ...competitors.map((competitor) => ({
                    ogSlug: `compare-${competitor.slug}`,
                    ogTitle: `vs ${competitor.name}`,
                    ogTagline: competitor.tagline,
                    ogFeatures: compareSocialFeatures
                }))
            ]
        }),
        indexNowPlugin({
            siteUrl: docsConfig.url,
            key: indexNowKey,
            productionMode: 'indexnow'
        }),
        svelteMotionOptimize(),
        tailwindcss(),
        sveltekit({
            preprocess: [
                vitePreprocess(),
                mdsvex({
                    rehypePlugins: [rehypeKeepCase, rehypeHeadingIds],
                    highlight: {
                        highlighter: async (code, lang, meta = '') => {
                            lang ??= 'text'
                            const lightHtml = highlighter.codeToHtml(code, {
                                lang,
                                theme: 'github-light'
                            })
                            const darkHtml = highlighter.codeToHtml(code, {
                                lang,
                                theme: 'one-dark-pro'
                            })

                            const titleMatch = meta?.match(/title="([^"]+)"/)
                            const title = titleMatch ? ` data-title="${titleMatch[1]}"` : ''
                            const codeBase64 = Buffer.from(code).toString('base64')

                            const combinedHtml = `
                        <div class="shiki-container" data-lang="${lang}" data-code="${codeBase64}"${title}>
                            <div class="shiki-light">${lightHtml}</div>
                            <div class="shiki-dark">${darkHtml}</div>
                        </div>
                    `

                            return `{@html ${JSON.stringify(combinedHtml)}}`
                        }
                    }
                })
            ],
            extensions: ['.svelte', '.svx'],
            adapter: adapter(),
            paths: {
                relative: false
            },
            csp: {
                mode: 'hash',
                directives: {
                    'default-src': ['self'],
                    'script-src': [
                        'self',
                        'https://*.ahrefs.com',
                        'https://*.posthog.com',
                        'https://t.svelte.page',
                        'unsafe-inline'
                    ],
                    'style-src': ['self', 'unsafe-inline'],
                    'img-src': ['self', 'data:', 'https:'],
                    'font-src': ['self', 'data:'],
                    'worker-src': ['self', 'blob:'],
                    'connect-src': [
                        'self',
                        'https://api.github.com',
                        'https://registry.npmjs.org',
                        'https://svelte.page',
                        'https://*.ahrefs.com',
                        'https://*.posthog.com',
                        'https://t.svelte.page',
                        'https://*.ingest.sentry.io',
                        'https://*.ingest.us.sentry.io'
                    ]
                }
            }
        })
    ],
    resolve: {
        conditions: ['browser']
    },
    test: {
        include: ['src/**/*.{test,spec}.{js,ts}']
    }
})
