FROM node

ENV MONGO_DB_USERNAME=pranjal \
    MONGO_DB_PWD=pranjal

RUN mkdir -p user/nodeapp

COPY . /user/nodeapp

CMD ["node", "/user/nodeapp/server.js"]



