# Build stage - Simple version (skips prerender)
FROM node:16-alpine as build
LABEL org.opencontainers.image.title="rowthtechio-admin"
WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps
COPY . .

# Skip preflight checks
ENV SKIP_PREFLIGHT_CHECK=true
ENV NODE_ENV=production

# Use build:docker script which skips prerendering
RUN npm run build:docker

# Inject per-route meta tags into separate HTML files
RUN node inject-meta.js
RUN node generate-blog-html.js

# Production stage
FROM nginx:alpine
LABEL org.opencontainers.image.title="rowthtechio-admin"
COPY --from=build /app/build /usr/share/nginx/html

# Create nginx config directly in the Dockerfile
RUN echo 'server { \
    listen 80; \
    root /usr/share/nginx/html; \
    index index.html; \
    gzip on; \
    gzip_min_length 1000; \
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript; \
    location = / { try_files /index.html =404; } \
    location = /about { try_files /about.html =404; } \
    location = /services { try_files /services.html =404; } \
    location = /careers { try_files /careers.html =404; } \
    location = /blog { try_files /blog.html =404; } \
    location = /portfolio { try_files /portfolio.html =404; } \
    location = /mobiledevelopment { try_files /mobiledevelopment.html =404; } \
    location = /healthcare-software-development-usa/ { try_files /healthcare.html =404; } \
    location = /real-estate-software-development-usa/ { try_files /realestate.html =404; } \
    location = /automotive { try_files /automotive.html =404; } \
    location = /banking { try_files /banking.html =404; } \
    location = /finance { try_files /finance.html =404; } \
    location = /e-learning-software-development-usa/ { try_files /e-learning.html =404; } \
    location = /food { try_files /food.html =404; } \
    location = /cto { try_files /cto.html =404; } \
    location = /cost-estimation { try_files /cost-estimation.html =404; } \
    location / { \
        try_files $uri $uri.html $uri/ /index.html; \
    } \
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ { \
        expires 30d; \
        add_header Cache-Control "public, no-transform"; \
    } \
    add_header X-Frame-Options "SAMEORIGIN"; \
    add_header X-XSS-Protection "1; mode=block"; \
    add_header X-Content-Type-Options "nosniff"; \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
