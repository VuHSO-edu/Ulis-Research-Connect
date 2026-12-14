FROM nginx:alpine

# Remove default nginx config
RUN rm -f /etc/nginx/conf.d/default.conf

# Copy lightweight gzip + static caching config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy only the required static site files
COPY index.html styles.css script.js /usr/share/nginx/html/
COPY assets/logo.svg assets/image1.jpg assets/image2.png assets/image3.png /usr/share/nginx/html/assets/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
