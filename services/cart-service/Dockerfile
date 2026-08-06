# ---------- Dependencies ----------
FROM node:24-alpine AS dependencies

WORKDIR /app

COPY package*.json ./

RUN npm ci

# ---------- Build ----------
FROM node:24-alpine AS build

WORKDIR /app

COPY --from=dependencies /app/node_modules ./node_modules
COPY . .


# ---------- Runtime ----------
FROM node:24-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=build /app/src ./src

RUN addgroup -S nodejs && adduser -S nodeuser -G nodejs

ENV NODE_ENV=production

USER nodeuser

EXPOSE 3005

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD node -e "fetch('http://localhost:3005/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"


CMD ["npm", "start"]