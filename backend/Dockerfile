# Docker-образ backend (NestJS).
# Сборка разбита на этапы (stage): каждый FROM — отдельный шаг.
# В финальный образ runtime попадают только production-зависимости и собранный dist/,
# поэтому образ получается меньше, а devDependencies и исходники в него не попадают.
# Сборка вручную: docker build -t full-stack-2-backend ./backend

# Этап 1. Ставим все зависимости (включая devDependencies: nest cli, typescript и т.п.).
# Сначала копируем только package.json и package-lock.json, чтобы слой с npm ci
# брался из кэша, пока не изменились зависимости.
FROM node:26-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# Этап 2. Компилируем TypeScript в папку dist/.
FROM deps AS build
COPY . .
RUN npm run build

# Этап 3. Одноразовый образ для миграций БД.
# В compose запускается перед backend и завершается с кодом 0.
# Наследует build, потому что drizzle-kit лежит в devDependencies.
FROM build AS migrate
CMD ["npm", "run", "db:migrate"]

# Этап 4. Ставим только production-зависимости (без nest cli, typescript и прочего dev-мусора).
FROM node:26-alpine AS prod-deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Этап 5. Финальный лёгкий образ, который реально запускается в проде.
FROM node:26-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
# package.json нужен в runtime, потому что в нём указано "type": "module"
COPY package.json ./
COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
# Запускаем приложение не от root — безопаснее
USER node
# Порт только документирует, что слушает приложение (наружу его пробрасывает compose)
EXPOSE 3000
CMD ["node", "dist/main.js"]
