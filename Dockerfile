FROM nginxinc/nginx-unprivileged:alpine

COPY --chown=root:root --chmod=644 index.html /usr/share/nginx/html/index.html

USER nginx

EXPOSE 8080