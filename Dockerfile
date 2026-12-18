FROM node:26-alpine AS base

WORKDIR /app

ENV COREPACK_HOME=/opt/corepack

RUN rm -f /usr/local/bin/yarn /usr/local/bin/yarnpkg \
    && npm install --global corepack@latest \
    && corepack enable \
    && corepack install --global yarn@4.19.0 \
    && chmod -R a+rX /opt/corepack

# Install all dependencies for development and building
FROM base AS dev_deps

COPY package.json yarn.lock .yarnrc.yml ./
COPY .yarn ./.yarn

RUN --mount=type=cache,target=/root/.yarn/berry \
    yarn install --immutable

# Production build
FROM dev_deps AS build

COPY . .

RUN node --run build

# Install production dependencies only
FROM base AS prod_deps

COPY package.json yarn.lock .yarnrc.yml ./
COPY .yarn ./.yarn

RUN --mount=type=cache,target=/root/.yarn/berry \
    yarn install --immutable

RUN yarn install --immutable --mode=skip-build

# Development image
FROM base AS dev

ENV NODE_ENV=development

COPY --from=dev_deps --chown=node:node /app/node_modules ./node_modules

COPY --chown=node:node tsconfig.json .
COPY --chown=node:node tsconfig.node.json .

USER node

VOLUME /bin
VOLUME /app/projects
VOLUME /app/public
VOLUME /app/src
VOLUME /app/vite-plugin-project-builder
VOLUME /app/index.html
VOLUME /app/vite.config.ts
VOLUME /app/vite.config.server.ts

CMD ["yarn", "dev"]

# Production image
FROM base AS prod

ENV NODE_ENV=production

COPY --from=prod_deps --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
COPY --chown=node:node package.json .

USER node

CMD ["node", "--run", "start"]
