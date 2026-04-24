# ─────────────────────────────────────────────────────
# Stage 1: BASE IMAGE
# We use Node.js 20 on lightweight Alpine Linux
# Alpine = very small size (saves space on Kubernetes)
# ─────────────────────────────────────────────────────
FROM node:20-alpine

# Who maintains this image (your info)
LABEL maintainer="UNHRS Team"
LABEL description="UNHRS Healthcare Backend API"

# ─────────────────────────────────────────────────────
# Create working directory inside the container
# All our app files will live here
# ─────────────────────────────────────────────────────
WORKDIR /app

# ─────────────────────────────────────────────────────
# Copy package.json FIRST (before copying all code)
# Why? Docker caches layers. If only code changes
# but not package.json, it reuses cached node_modules
# This makes rebuilds MUCH faster
# ─────────────────────────────────────────────────────
COPY package*.json ./

# Install only production dependencies
# --omit=dev = skip nodemon and other dev tools
RUN npm install --omit=dev

# ─────────────────────────────────────────────────────
# Now copy all application code
# ─────────────────────────────────────────────────────
COPY . .

# ─────────────────────────────────────────────────────
# Tell Docker this container listens on port 5000
# This is documentation - doesn't actually open the port
# ─────────────────────────────────────────────────────
EXPOSE 5000

# ─────────────────────────────────────────────────────
# Health check - Docker will ping this every 30 seconds
# to know if the container is healthy or crashed
# ─────────────────────────────────────────────────────
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:5000/health || exit 1

# ─────────────────────────────────────────────────────
# Command to start the app
# ─────────────────────────────────────────────────────
CMD ["node", "server.js"]