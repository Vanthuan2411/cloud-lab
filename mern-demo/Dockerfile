FROM node:24

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY server ./server

EXPOSE 5000

CMD ["npm", "start"]