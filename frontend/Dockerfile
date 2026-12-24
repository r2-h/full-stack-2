# syntax=docker/dockerfile:1

FROM node:26-slim AS build
WORKDIR /app
ENV SKIP_OPENAPI=true
COPY package.json package-lock.json ./
RUN npm ci --legacy-peer-deps
COPY . .
RUN npm run build

FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
