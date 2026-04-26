# Build stage
FROM node:18-alpine as builder

WORKDIR /app/frontend

# Copy package files
COPY frontend/package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY frontend/ .

# Build the application
RUN npm run build

# Production stage
FROM node:18-alpine

# Install simple HTTP server
RUN npm install -g serve

WORKDIR /app

# Copy built application from builder
COPY --from=builder /app/frontend/dist ./dist

# Expose port
EXPOSE 3000

# Set environment
ENV NODE_ENV=production

# Serve the application
CMD ["serve", "-s", "dist", "-l", "3000"]
