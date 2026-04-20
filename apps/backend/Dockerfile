FROM node:22-alpine AS base

RUN corepack enable

FROM base AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY apps/backend ./apps/backend
COPY turbo.json ./
WORKDIR /app/apps/backend
RUN npx prisma generate
RUN npx nest build

FROM base AS runner
WORKDIR /app/apps/backend

ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nodejs

USER nodejs

COPY --from=builder /app/apps/backend/dist ./dist
COPY --from=builder /app/apps/backend/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/apps/backend/node_modules/@prisma ./node_modules/@prisma
COPY --from=builder /app/apps/backend/node_modules/prisma ./node_modules/prisma
COPY --from=builder /app/apps/backend/node_modules/decimal.js ./node_modules/decimal.js
COPY --from=builder /app/apps/backend/node_modules/runtime ./node_modules/runtime
COPY --from=builder /app/apps/backend/node_modules/ms ./node_modules/ms
COPY --from=builder /app/apps/backend/package.json ./
COPY --from=builder /app/apps/backend/prisma ./prisma

EXPOSE 3001

CMD ["node", "dist/main.js"]