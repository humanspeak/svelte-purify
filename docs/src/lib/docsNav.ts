import type { Breadcrumb, NavItem, NavSection, PagerItem } from '@humanspeak/docs-kit'
import BookOpen from '@lucide/svelte/icons/book-open'
import Code from '@lucide/svelte/icons/code'
import Cpu from '@lucide/svelte/icons/cpu'
import Rocket from '@lucide/svelte/icons/rocket'
import Scissors from '@lucide/svelte/icons/scissors'
import ShieldCheck from '@lucide/svelte/icons/shield-check'
import SlidersHorizontal from '@lucide/svelte/icons/sliders-horizontal'

export interface HeaderNavLink {
    label: string
    href: string
    external?: boolean
}

export const headerNav: HeaderNavLink[] = [
    { label: 'docs', href: '/docs' },
    { label: 'examples', href: '/examples' },
    { label: 'compare', href: '/compare' },
    { label: 'blog', href: '/blog' }
]

export const docsSections: NavSection[] = [
    {
        title: 'Get Started',
        icon: Rocket,
        items: [
            { title: 'Get Started', href: '/docs', icon: Rocket },
            { title: 'API Reference', href: '/docs/api-reference', icon: Code }
        ]
    },
    {
        title: 'Guides',
        icon: BookOpen,
        items: [
            {
                title: 'DOMPurify Options',
                href: '/docs/dompurify-options',
                icon: SlidersHorizontal
            },
            {
                title: 'Snippets & Truncation',
                href: '/docs/snippets-and-truncation',
                icon: Scissors
            },
            { title: 'Security & XSS Defense', href: '/docs/security', icon: ShieldCheck },
            { title: 'SSR & Edge Rendering', href: '/docs/ssr-and-hydration', icon: Cpu }
        ]
    }
]

export const docsPagerItems: PagerItem[] = docsSections.flatMap((section) =>
    section.items.map((item) => ({
        href: item.href,
        label: `${item.title}.`
    }))
)

export const purifyLoveAndRespect: NavItem[] = [
    {
        title: 'DOMPurify (cure53)',
        href: 'https://github.com/cure53/DOMPurify',
        external: true
    },
    {
        title: 'Svelte 5',
        href: 'https://svelte.dev',
        external: true
    }
]

const BLOG_TITLES: Record<string, string> = {
    'safely-rendering-html-in-svelte-5': 'Safely Rendering HTML in Svelte 5'
}

export function buildBlogBreadcrumbs(pathname: string): Breadcrumb[] {
    const clean = pathname.replace(/\/+$/, '')
    if (clean === '/blog') {
        return [{ title: 'Blog' }]
    }
    const slug = clean.replace(/^\/blog\//, '')
    return [{ title: 'Blog', href: '/blog' }, { title: BLOG_TITLES[slug] ?? slug }]
}
