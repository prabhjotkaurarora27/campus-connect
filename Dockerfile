FROM node:18-alpine

# Set working directory
WORKDIR /app/backend

# Copy backend package files
COPY backend/package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy backend source code
COPY backend/ .

# Expose port
EXPOSE 5001

# Set environment
ENV NODE_ENV=production

# Start server
CMD ["node", "server.js"]
