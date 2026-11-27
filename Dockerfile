FROM node:20-alpine AS build

WORKDIR /app

ARG ALGOLIA_APP_ID
ARG ALGOLIA_INDEX_NAME
ARG ALGOLIA_SEARCH_API_KEY
ARG DOCS_GTM_ID

ENV ALGOLIA_APP_ID=$ALGOLIA_APP_ID
ENV ALGOLIA_INDEX_NAME=$ALGOLIA_INDEX_NAME
ENV ALGOLIA_SEARCH_API_KEY=$ALGOLIA_SEARCH_API_KEY
ENV DOCS_GTM_ID=$DOCS_GTM_ID

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:1.30.8-alpine3.24 AS runtime

COPY --from=build /app/build /usr/share/nginx/html
COPY ./nginx/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

