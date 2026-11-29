# Stage 1: Build the React + TypeScript + Vite application
FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# Stage 2: Serve the frontend and same-origin Azure TTS proxy from Node.
FROM node:22-alpine AS runner

WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/dist ./dist
COPY server ./server

EXPOSE 3000

CMD ["node", "server/index.mjs"]
