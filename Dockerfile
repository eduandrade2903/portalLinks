FROM nginx:alpine

# Remove os arquivos padrão do Nginx e copia os arquivos do portal
RUN rm -rf /usr/share/nginx/html/*
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html style.css script.js /usr/share/nginx/html/

EXPOSE 80