# Production multi-stage Dockerfile for Success Chapel (Next.js 16 + Payload CMS 3)
# Built in GitHub Actions (zero server compilation) and pushed to GHCR.

FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat

# 1. Install dependencies
FROM base AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && corepack prepare pnpm@10.12.4 --activate && pnpm install --frozen-lockfile

# 2. Build standalone Next.js + Payload production bundle
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ARG NEXT_PUBLIC_SERVER_URL=https://successchapel.or.tz
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV NEXT_PUBLIC_SERVER_URL=${NEXT_PUBLIC_SERVER_URL}
ENV PAYLOAD_SECRET=docker-build-placeholder-overridden-at-runtime
ENV DATABASE_URL=postgres://placeholder:placeholder@127.0.0.1:5432/placeholder
ENV CRON_SECRET=docker-build-placeholder
ENV PREVIEW_SECRET=docker-build-placeholder
ENV NODE_OPTIONS="--max-old-space-size=4096 --no-deprecation"

RUN corepack enable && corepack prepare pnpm@10.12.4 --activate && pnpm run build

# Bundle drizzle-kit runtime API into standalone node_modules for production auto-schema sync
RUN mkdir -p /app/.next/standalone/node_modules/drizzle-kit && \
    DK_DIR="$(node -e 'const dbPg = require.resolve("@payloadcms/db-postgres"); const drz = require.resolve("@payloadcms/drizzle", { paths: [dbPg] }); console.log(require("path").dirname(require.resolve("drizzle-kit/api", { paths: [drz] })))')" && \
    cp "$DK_DIR/package.json" "$DK_DIR/api.js" "$DK_DIR/api.mjs" /app/.next/standalone/node_modules/drizzle-kit/

# 3. Minimal production runner (no source code, no build tools)
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/database ./database

RUN mkdir -p /app/public/media && chown -R nextjs:nodejs /app/public /app/.next

USER nextjs
EXPOSE 3000

CMD ["node", "server.js"]
