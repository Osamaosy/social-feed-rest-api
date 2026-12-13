FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

# Uploaded post images are written here by multer.
RUN mkdir -p images

EXPOSE 8080

CMD ["node", "app.js"]
