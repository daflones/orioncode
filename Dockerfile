# ---------- build ----------
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Endpoint real das candidaturas. Vazio = modo demonstracao.
# No EasyPanel, defina como variavel de ambiente de build.
ARG VITE_APPLICATION_ENDPOINT=""
ENV VITE_APPLICATION_ENDPOINT=$VITE_APPLICATION_ENDPOINT

RUN npm run build

# ---------- serve ----------
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
