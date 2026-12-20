FROM node:26-alpine AS base

WORKDIR /app

# Corepack and Yarn setup
FROM base AS corepack

ENV COREPACK_HOME=/opt/corepack
ENV YARN_CACHE_FOLDER=/yarn-cache

COPY package.json .

RUN rm -f /usr/local/bin/yarn /usr/local/bin/yarnpkg \
    && npm install --global corepack@latest \
    && corepack enable \
    && corepack install \
    && chown -R node:node /opt/corepack

# Install all dependencies for development and building
FROM corepack AS dev_deps

RUN apk add --no-cache git

COPY package.json yarn.lock .yarnrc.yml ./
COPY .yarn ./.yarn

RUN --mount=type=cache,id=yarn-cache,target=/yarn-cache,sharing=locked \
    yarn install --immutable

# Production build
FROM dev_deps AS build

COPY . .

RUN node --run build

# Install production dependencies only
FROM dev_deps AS prod_deps

ENV NODE_ENV=production

RUN --mount=type=cache,id=yarn-cache,target=/yarn-cache,sharing=locked \
    yarn workspaces focus --production \
    && find node_modules -type f -name '*.map' -delete

# Development image
FROM corepack AS dev

ENV NODE_ENV=development

COPY --from=dev_deps --chown=node:node /app/node_modules ./node_modules

COPY --chown=node:node tsconfig.json .
COPY --chown=node:node tsconfig.node.json .

RUN chown node:node /app

USER node

CMD ["yarn", "dev"]

# Production image
FROM base AS prod

ENV NODE_ENV=production

COPY --from=prod_deps --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
COPY --chown=node:node package.json .

USER node

CMD ["dist/server/main.js"]
