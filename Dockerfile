FROM node:20-bookworm-slim

WORKDIR /app

COPY .npmrc package.json package-lock.json ./
COPY frontend/package.json frontend/
COPY backend/package.json backend/
RUN sed -i 's|https://npm.ideolys.com|https://registry.npmjs.org|g' package-lock.json \
  && npm ci

COPY . .

# Lockfile is often generated on macOS; install native optional deps for the build arch.
ARG TARGETARCH
RUN if [ "$TARGETARCH" = "amd64" ]; then \
      npm install --no-save --workspace=frontend \
        @rollup/rollup-linux-x64-gnu \
        @tailwindcss/oxide-linux-x64-gnu; \
    elif [ "$TARGETARCH" = "arm64" ]; then \
      npm install --no-save --workspace=frontend \
        @rollup/rollup-linux-arm64-gnu \
        @tailwindcss/oxide-linux-arm64-gnu; \
    fi

ARG VITE_GOOGLE_CLIENT_ID=
ENV VITE_GOOGLE_CLIENT_ID=$VITE_GOOGLE_CLIENT_ID

RUN npm run prisma:generate -w backend \
  && npm run build -w backend \
  && npm run build -w frontend

ENV NODE_ENV=production
ENV PORT=8080
EXPOSE 8080

CMD ["sh", "-c", "npm exec -w backend prisma migrate deploy && npm run start:prod -w backend"]