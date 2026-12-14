FROM node:24-alpine
WORKDIR /app
COPY app.js test.js ./
USER node
CMD ["node", "app.js"]
