# ----------- base: shared by both dev and prod -----------
FROM node:24-alpine AS base
# Prisma needs openssl on Alpine
RUN apk add --no-cache openssl
WORKDIR /app
# prisma generate (runs inside npm install via "postinstall") needs the schema and config
COPY package*.json prisma.config.js ./
COPY prisma ./prisma

# ---------------- all dependencies, auto-restart on file changes -----------
FROM base AS dev
RUN npm ci
COPY . .
ENV NODE_ENV=development
EXPOSE 3000
CMD ["sh", "-c", "npm install && npx prisma migrate deploy && npm run dev:docker"]

# ---------- Render builds the last stage by default ----------
FROM base AS prod
RUN npm ci --omit=dev
COPY . .
ENV NODE_ENV=production
EXPOSE 3000
USER node
CMD ["sh", "-c", "npx prisma migrate deploy && exec node src/server.js"]