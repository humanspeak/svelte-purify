<script lang="ts">
    import { asset, resolve } from '$app/paths'
    import { motion } from '@humanspeak/svelte-motion'
</script>

<footer class="flex flex-col items-center justify-between gap-1 px-2 text-sm sm:flex-row">
    <p class="text-center">
        Made with <motion.span
            animate={{
                scale: [1, 1.2, 1, 1.1, 1]
            }}
            transition={{
                duration: 1.2,
                repeat: Infinity,
                repeatDelay: 0.8,
                ease: 'easeInOut'
            }}
            style="transform-origin: center center;"
            class="inline-block origin-center align-middle leading-none"
        >
            <i class="fa-duotone fa-heart"></i>
        </motion.span> by
        <a
            class="humanspeak underline-offset-4 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
            href="https://humanspeak.com"
        >
            Humanspeak
        </a>
    </p>
    <nav
        aria-label="Footer navigation"
        class="text-muted-foreground flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs"
    >
        <a href={resolve('/docs')} class="hover:text-foreground transition-colors">Documentation</a>
        <a href={asset('llms.txt')} class="hover:text-foreground transition-colors">llms.txt</a>
        <a
            href="https://svelte.page"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-foreground transition-colors"
        >
            All Svelte Libraries
        </a>
        <a
            href="https://markdown.svelte.page"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-foreground transition-colors"
        >
            Svelte Markdown
        </a>
    </nav>
</footer>

<style>
    p {
        margin: 0 !important;
    }

    .fa-heart {
        --fa-secondary-color: red;
    }
</style>
