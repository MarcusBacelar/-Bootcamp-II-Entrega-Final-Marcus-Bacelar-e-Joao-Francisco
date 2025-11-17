# apps/web/Dockerfile

# Estágio 1: "Build" (Construir)
FROM node:20-alpine AS build
WORKDIR /app
COPY . .
RUN npm ci && npm run build

# Estágio 2: "Serve" (Servir)
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80