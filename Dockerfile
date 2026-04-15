FROM node:20-alpine

# Install essential dev tools
RUN apk add --no-cache git bash curl openssh

# Create app directory
WORKDIR /workspace

# Copy package files
COPY package*.json ./

# Install npm dependencies
RUN npm install

# Expose port (for the app)
EXPOSE 3000

# Default command
CMD ["npm", "start"]

