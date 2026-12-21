import type { Migration } from 'payload'

/**
 * Explicit Payload database migrations (generated via `pnpm migrate:create <name>`).
 * Executed automatically and non-interactively on production startup before additive schema sync.
 */
export const migrations: Migration[] = []
