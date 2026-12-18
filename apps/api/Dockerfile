# syntax=docker/dockerfile:1

# Stage 1: Base & Dependencies
FROM node:20-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.15.4 --activate
WORKDIR /app

# Stage 2: Dependencies
FROM base AS dependencies
WORKDIR /app

# Copy workspace configs and lockfiles
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api/package.json ./apps/api/
COPY apps/api/prisma ./apps/api/prisma/

# Install dependencies using BuildKit cache mount
RUN --mount=type=cache,id=pnpm,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile --filter api...

# Generate Prisma Client
RUN pnpm --filter api prisma:generate

# Stage 3: Builder
FROM base AS builder
WORKDIR /app
COPY --from=dependencies /app/node_modules ./node_modules
COPY --from=dependencies /app/apps/api/node_modules ./apps/api/node_modules
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api ./apps/api

# Build TypeScript to dist
RUN pnpm --filter api build

# Stage 4: Production Runner
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=5060
ENV PATH="/app/apps/api/node_modules/.bin:/app/node_modules/.bin:$PATH"

# Install OpenSSL for Prisma engine compatibility on Alpine and curl for healthcheck
RUN apk add --no-cache openssl libc6-compat curl

# Copy necessary files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api/package.json ./apps/api/
COPY apps/api/prisma ./apps/api/prisma
COPY --from=dependencies /app/node_modules ./node_modules
COPY --from=dependencies /app/apps/api/node_modules ./apps/api/node_modules
COPY --from=builder /app/apps/api/dist ./apps/api/dist
COPY apps/api/docker-entrypoint.sh ./apps/api/docker-entrypoint.sh

# Ensure clean LF line endings and execution permissions
RUN sed -i 's/\r$//' /app/apps/api/docker-entrypoint.sh && \
    chmod +x /app/apps/api/docker-entrypoint.sh && \
    mkdir -p /app/storage/certificates /app/storage/signatures /app/storage/logos /app/storage/banners

EXPOSE 5060

ENTRYPOINT ["/bin/sh", "/app/apps/api/docker-entrypoint.sh"]
