# Docker-образ frontend.
# Два этапа: сначала Node собирает статику React через Vite, затем nginx раздаёт её.
# В финальном образе нет Node и node_modules — только nginx и готовые файлы.
# Сборка вручную: docker build -t full-stack-2-frontend ./frontend

# Этап 1. Сборка SPA в статические файлы dist/.
FROM node:26-slim AS build
WORKDIR /app
# API-клиент генерируется вручную (npm run openapi-ts) и уже лежит в репозитории,
# поэтому при сборке в Docker backend не нужен
COPY package.json package-lock.json ./
# --legacy-peer-deps нужен, потому что часть пакетов ещё не заявляет совместимость с TypeScript 7
RUN npm ci --legacy-peer-deps
COPY . .
RUN npm run build

# Этап 2. Финальный образ — nginx со статикой и нашим конфигом.
FROM nginx:alpine AS runtime
# Кладём свой конфиг вместо стандартного default.conf из образа nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Копируем собранные файлы в папку, которую раздаёт nginx
COPY --from=build /app/dist /usr/share/nginx/html
# Порт только документируется; наружу его пробрасывает compose
EXPOSE 80
# CMD не нужен: образ nginx уже содержит свою команду запуска
