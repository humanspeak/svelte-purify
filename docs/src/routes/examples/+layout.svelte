<script lang="ts">
    import { enhanceCodeBlocks, ExampleLayoutV2 } from '@humanspeak/docs-kit'
    import favicon from '#lib/assets/logo.svg'
    import ExampleDocLink from '#lib/components/general/ExampleDocLink.svelte'
    import ExamplePager from '#lib/components/general/ExamplePager.svelte'
    import { docsConfig } from '#lib/docs-config.js'
    import { headerNav } from '#lib/docsNav.js'
    import rootPkg from '../../../../package.json'
    import '@fontsource-variable/inter/index.css'
    import '@fontsource-variable/jetbrains-mono/index.css'

    const { children } = $props()
    const PKG_VERSION = rootPkg.version
</script>

<ExampleLayoutV2 config={docsConfig} {favicon} version={PKG_VERSION} nav={headerNav}>
    <div class="flex flex-1 flex-col" use:enhanceCodeBlocks>
        {@render children?.()}
        <div class="ex-footer-stack mt-auto pt-8">
            <ExampleDocLink />
            <ExamplePager />
        </div>
    </div>
</ExampleLayoutV2>

<style>
    .ex-footer-stack :global(.dk-pager-push) {
        margin-top: 0;
        padding-top: 0;
    }
</style>
