# ─────────────────────────────────────────────────────
# Stage 1: BUILD STAGE
# We use Node.js to build the React app into static files
# ─────────────────────────────────────────────────────
FROM node:20-alpine AS builder

LABEL description="UNHRS Healthcare Frontend"

WORKDIR /app

# Copy package files first (for caching)
COPY package*.json ./

# Install all dependencies (including dev, needed for build)
RUN npm install

# Copy all React source code
COPY . .

# Build React app for production
# This creates a /app/build folder with HTML, CSS, JS files
RUN npm run build

# ─────────────────────────────────────────────────────
# Stage 2: SERVE STAGE
# We use NGINX to serve the built files
# We throw away the Node.js build stage
# Final image is much smaller (NGINX only)
# ─────────────────────────────────────────────────────
FROM nginx:alpine

# Copy built React files into NGINX's web folder
COPY --from=builder /app/build /usr/share/nginx/html

# Copy our custom NGINX config (we create this next)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# NGINX listens on port 80
EXPOSE 80

# NGINX health check
HEALTHCHECK --interval=30s --timeout=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:80 || exit 1

# Start NGINX
CMD ["nginx", "-g", "daemon off;"]