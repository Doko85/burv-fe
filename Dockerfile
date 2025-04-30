#https://dev.to/this-is-angular/multi-stage-docker-builds-with-angular-and-nginx-4j9d
# First stage builds the application
FROM node:22-alpine AS builder
ARG BUILD_ENV='local'
ARG NPM_REGISTRY
ARG NPM_PROXY
 
# Make /app as working directory
WORKDIR /app
# Copy package.json file
COPY package.json .
COPY package-lock.json .
#COPY .npmrc .npmrc
# Install dependencies
RUN npm install --legacy-peer-deps --force
# Copy the source code to the /app directory
COPY . .
 
# Increase memory limit for Node.js
ENV NODE_OPTIONS="--max-old-space-size=4096"
# Build the application
RUN npm run build --  --output-path=dist --output-hashing=all
######  Use NgInx alpine image  ######
# Fase 2: Creazione dell'immagine Nginx per servire l'app
FROM registry.access.redhat.com/ubi9/nginx-120
# Copy nginx config file
#COPY ./nginx/nginx.conf ./nginx.conf
ADD ./nginx/nginx.conf "${NGINX_CONF_PATH}"
COPY --from=builder /app/dist ./
USER 0
RUN chown -R 1001:0 ./
USER 1001
# Start NgInx service
#CMD ["nginx", "-g", "daemon off;"]
CMD ["/bin/sh",  "-c",  "envsubst < /opt/app-root/src/assets/env.template.js > /opt/app-root/src/assets/env.js && exec nginx -g 'daemon off;'"]