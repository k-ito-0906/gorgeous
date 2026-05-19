FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

# 外部からコンテナのポートにアクセスできるよう環境変数を設定
ENV HOST=0.0.0.0

CMD ["npm", "run", "dev"]