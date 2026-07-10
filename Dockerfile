# Etapa 1: build de la app con Node y pnpm
FROM node:22-alpine AS build

WORKDIR /app

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

RUN corepack enable && corepack prepare pnpm@10.13.1 --activate

# Copiar manifiestos de dependencias
COPY package.json pnpm-lock.yaml ./

# Instalar deps dentro del contenedor
RUN pnpm install --frozen-lockfile

# Copiar el resto del codigo fuente
COPY . .

# Build de produccion
RUN pnpm build

# Etapa opcional: dev server Vite, siempre dentro de Docker
FROM node:22-alpine AS dev

WORKDIR /app

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

RUN corepack enable && corepack prepare pnpm@10.13.1 --activate

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .

EXPOSE 5173

CMD ["pnpm", "dev", "--host", "0.0.0.0"]

# Etapa 2: servir estaticos con Nginx
FROM nginx:1.27-alpine

# Copiar los artefactos de build
COPY --from=build /app/dist /usr/share/nginx/html

# Exponer puerto HTTP
EXPOSE 80

# Comando de arranque
CMD ["nginx", "-g", "daemon off;"]
