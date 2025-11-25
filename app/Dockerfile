# ---- build stage ---
FROM node:18-alpine AS builder
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* ./
RUN npm ci --production || npm install --production

# copy app code
COPY . .

# ---- final stage -----
FROM node:18-alpine
WORKDIR /app

# create non-root user
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# copy deps and app from the builder
COPY --from=builder /app /app
RUN chown -R appuser:appgroup /app

USER appuser
ENV NODE_ENV=production
EXPOSE 3000

HEALTHCHECK --interval=10s --timeout=3s --retries=5 \
 CMD wget --spider -q http://localhost:3000/health || exit 1
CMD [ "node", "server.js" ]
