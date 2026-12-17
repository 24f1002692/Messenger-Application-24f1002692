# ----------- base: shared by both dev and prod -----------
FROM node:24-alpine AS base
WORKDIR /app
COPY package*.json ./

# ---------------- all dependencies, auto-restart on file changes -----------
FROM base AS dev
RUN npm ci
COPY . .
ENV NODE_ENV=development
EXPOSE 3000
CMD ["npm", "run", "dev:docker"]

# ---------- Render builds the last stage by default ----------
FROM base AS prod
RUN npm ci --omit=dev
COPY . .
ENV NODE_ENV=production
EXPOSE 3000
USER node
CMD ["node", "src/server.js"]