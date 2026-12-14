import { PUBLIC_ENVIRONMENT, PUBLIC_SENTRY_DSN } from '$app/env/public'
import { createSecurityHeadersHandle } from '@humanspeak/docs-kit/hooks'
import * as Sentry from '@sentry/cloudflare'
import { sequence, type Handle } from '@sveltejs/kit/hooks'

const sentryHandle: Handle = async ({ event, resolve }) => {
    if (PUBLIC_SENTRY_DSN) {
        Sentry.sentryPagesPlugin(() => ({
            environment: PUBLIC_ENVIRONMENT,
            dsn: PUBLIC_SENTRY_DSN
        }))
    }
    return resolve(event)
}

export const handle: Handle = sequence(sentryHandle, createSecurityHeadersHandle())
