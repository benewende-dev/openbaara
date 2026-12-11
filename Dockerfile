# OpenBaara sur Fly.io. Image complète (pas « standalone ») : Prisma et tsx
# restent disponibles pour les migrations (release_command), les données de
# départ et la création d'un compte de la console (fly ssh console).
FROM node:24-slim
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

COPY package.json package-lock.json prisma.config.ts ./
COPY prisma ./prisma
RUN npm ci

COPY . .
# NEXT_PUBLIC_* est figé dans le code au moment de la construction.
ARG NEXT_PUBLIC_SITE_URL=https://openbaara.com
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
# La construction n'ouvre pas la base : une adresse factice suffit.
RUN DATABASE_URL=postgresql://build:build@127.0.0.1:1/build npm run build

ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0
EXPOSE 3000
CMD ["npm", "start"]
