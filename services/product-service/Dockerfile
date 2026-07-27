# Builder Stage 
FROM node:22-alpine AS builder

WORKDIR /app

# Copy dependency files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy Prisma schema
COPY prisma ./prisma

# Generate Prisma Client
RUN npx prisma generate

# Copy application source
COPY src ./src

# Remove development dependencies
RUN npm prune --omit=dev


# Runtime Stage 
FROM node:22-alpine

WORKDIR /app

ENV NODE_ENV=production

# Copy production dependencies
COPY --from=builder --chown=node:node /app/node_modules ./node_modules

# Copy package metadata
COPY --from=builder --chown=node:node /app/package*.json ./

# Copy application source
COPY --from=builder --chown=node:node /app/src ./src

# Copy Prisma files
COPY --from=builder --chown=node:node /app/prisma ./prisma

# Use non-root user provided by the Node image
USER node

EXPOSE 3002

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD node -e "fetch('http://localhost:3002/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "src/server.js"]