# ---------- base: Node + dependencies ----------
FROM node:24-slim AS base
WORKDIR /app
COPY package*.json ./
RUN npm ci

# ---------- dev: Vite dev server with hot reload on 5173 ----------
FROM base AS dev
COPY . .
EXPOSE 5173
CMD ["sh", "-c", "npm install && npm run dev -- --host 0.0.0.0"]

# ---------- build: makes the static files in /app/dist ----------
FROM base AS build
COPY . .
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build
# ------------ npm run build turns react code into plain static files in /app/dist------------

# ---------- prod: nginx serves the built files build in production ----------
FROM nginxinc/nginx-unprivileged:alpine AS prod
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080