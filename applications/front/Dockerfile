FROM node:22-alpine3.22

WORKDIR /app

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable && corepack prepare pnpm@10.15.1 --activate

COPY . .

RUN pnpm install

EXPOSE 5173