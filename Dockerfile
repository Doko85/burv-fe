# Stage 1: Build the app
ARG NODE_VERSION=22.17.1

# Create image based off of the official Node 22 image
FROM node:${NODE_VERSION}-alpine AS builder

# Copy package.json file
COPY package*.json ./

# Install dependencies
RUN npm ci && mkdir /app && mv ./node_modules /app/node_modules

# Make /app as working directory
WORKDIR /app

# Copy the source code to the /app directory
COPY . .
 
# Increase memory limit for Node.js
ENV NODE_OPTIONS="--max-old-space-size=4096"

# Build the application
RUN npm run build

######  Use NgInx alpine image  ######
# Stage 2: Creazione dell'immagine Nginx per servire l'app
FROM nginx:alpine

COPY --from=builder /app/dist/eos-880-burv-fe/browser /usr/share/nginx/html

# Copy nginx config file
COPY /nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 8080
EXPOSE 8080

# Start NgInx service
CMD ["/bin/sh",  "-c",  "envsubst < /usr/share/nginx/html/assets/env.template.js > /usr/share/nginx/html/assets/env.js && exec nginx -g 'daemon off;'"]