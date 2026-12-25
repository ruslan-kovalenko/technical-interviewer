FROM node:20-bookworm-slim

RUN apt-get update \
  && apt-get install -y openssl ca-certificates --no-install-recommends \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY .npmrc package.json package-lock.json ./
COPY frontend/package.json frontend/
COPY backend/package.json backend/
RUN sed -i 's|https://npm.ideolys.com|https://registry.npmjs.org|g' package-lock.json \
  && npm ci

COPY . .

# Lockfile is often generated on macOS; install native optional deps inside the image.
RUN ARCH=$(uname -m) && \
  if [ "$ARCH" = "x86_64" ]; then \
    npm install --no-save --workspace=frontend \
      @rollup/rollup-linux-x64-gnu \
      @tailwindcss/oxide-linux-x64-gnu; \
  elif [ "$ARCH" = "aarch64" ]; then \
    npm install --no-save --workspace=frontend \
      @rollup/rollup-linux-arm64-gnu \
      @tailwindcss/oxide-linux-arm64-gnu; \
  fi

ARG VITE_GOOGLE_CLIENT_ID=
RUN if [ -n "$VITE_GOOGLE_CLIENT_ID" ]; then \
      printf 'VITE_GOOGLE_CLIENT_ID=%s\n' "$VITE_GOOGLE_CLIENT_ID" > frontend/.env.production; \
    fi

RUN npm run prisma:generate -w backend \
  && npm run build -w backend \
  && npm run build -w frontend

ENV NODE_ENV=production
ENV PORT=8080
EXPOSE 8080

CMD ["sh", "-c", "npm exec -w backend prisma migrate deploy && npm run start:prod -w backend"]