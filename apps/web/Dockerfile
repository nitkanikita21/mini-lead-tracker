FROM node:22-alpine AS base

RUN corepack enable

FROM base AS deps
WORKDIR /app
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./
RUN pnpm install --filter=web

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY apps/web ./web
WORKDIR /app/web
RUN pnpm build

FROM base AS runner
WORKDIR /app/web

ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nodejs

USER nodejs

COPY --from=builder /app/web/.next ./.next
COPY --from=builder /app/web/public ./public
COPY --from=builder /app/web/node_modules ./node_modules
COPY --from=builder /app/web/package.json ./
COPY --from=builder /app/web/next.config.ts ./

EXPOSE 3000

CMD ["pnpm", "start"]