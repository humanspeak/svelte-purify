<script lang="ts">
    import { resolve } from '$app/paths'
    import { page } from '$app/state'
    import { Button } from '#lib/shadcn/components/ui/button/index.js'
    import * as Sidebar from '#lib/shadcn/components/ui/sidebar/index.js'
    import { mode } from 'mode-watcher'
    import ModeChanger from './ModeChanger.svelte'

    const isDocs = $derived(page.url.pathname.startsWith('/docs'))
</script>

<div class="grid grid-cols-3 items-center gap-2">
    <div class="flex items-center justify-start gap-2">
        <Sidebar.Trigger />
        <nav aria-label="Primary navigation" class="hidden items-center gap-1 sm:flex">
            <Button variant={isDocs ? 'ghost' : 'secondary'} size="sm" href={resolve('/')}>
                Playground
            </Button>
            <Button variant={isDocs ? 'secondary' : 'ghost'} size="sm" href={resolve('/docs')}>
                Documentation
            </Button>
        </nav>
    </div>
    <div class="text-center text-2xl font-extrabold sm:text-4xl">
        <a
            href={resolve('/')}
            class="inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-80"
        >
            {#if mode.current === 'dark'}
                <img src="/humanspeak-dark.svg" alt="humanspeak logo" class="h-8 sm:h-10" />
            {:else}
                <img src="/humanspeak.svg" alt="humanspeak logo" class="h-8 sm:h-10" />
            {/if}
            <span>/purify</span>
        </a>
    </div>
    <div class="flex items-center justify-end gap-1">
        <Button
            variant="ghost"
            size="sm"
            href={isDocs ? resolve('/') : resolve('/docs')}
            class="sm:hidden"
        >
            {isDocs ? 'Playground' : 'Docs'}
        </Button>
        <ModeChanger />
        <Button
            variant="ghost"
            size="icon"
            href="https://github.com/humanspeak/svelte-purify"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Svelte Purify on GitHub"
        >
            <i class="fa-brands fa-github text-xl"></i>
        </Button>
        <Button
            variant="ghost"
            size="icon"
            href="https://www.npmjs.com/package/@humanspeak/svelte-purify"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="@humanspeak/svelte-purify on npm"
        >
            <i class="fa-brands fa-npm text-xl"></i>
        </Button>
    </div>
</div>
