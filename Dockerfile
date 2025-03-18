ARG NODE_VERSION=22.14.0

# Create image based off of the official Node 22 image
FROM node:${NODE_VERSION}-alpine AS builder

# Copy dependency definitions
COPY package*.json ./

## installing and Storing node modules on a separate layer will prevent unnecessary npm installs at each build
## ToDo: check if the mv command is really necessary
RUN npm ci && mkdir /app && mv ./node_modules /app/node_modules

# Change directory so that our commands run inside this new directory
WORKDIR /app

# Get all the code needed to run the app
COPY . .

# Build bundles
RUN npm run build

# Stage 2: Serve app with nginx server

# Use official nginx image as the base image
FROM nginx:alpine

# Remove default Nginx website
RUN rm -rf /usr/share/nginx/html/*

ARG PROJECT_NAME=eos-880-burv-fe
# Copy the build output to replace the default nginx contents.
COPY --from=0 /app/dist/${PROJECT_NAME}/browser /usr/share/nginx/html

# Copy the nginx file to fix fallback issue on refreshing.
COPY /nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 4200
EXPOSE 4200

# Start Nginx server
CMD ["nginx", "-g", "daemon off;"]