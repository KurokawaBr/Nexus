FROM node:26.15.1-trixie-slim

WORKDIR /app
RUN npm install --global --no-audit --no-fund pnpm@11.25.0

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --prod --frozen-lockfile

COPY . .
ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000
CMD ["sh", "-c", "pnpm db:migrate && pnpm start"]
