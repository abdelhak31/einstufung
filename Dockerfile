FROM node:20-alpine
WORKDIR /app
RUN mkdir -p /app/data
COPY package.json package-lock.json ./
RUN npm ci --production
COPY . .
VOLUME ["/app/data"]
EXPOSE 3003
CMD ["node", "server.js"]
