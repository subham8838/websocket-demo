import {Redis} from "ioredis";

// optimized for horizontal scaling, we will use two separate connections for publishing and subscribing to Redis channels. This allows us to handle messages more efficiently in a distributed environment.
// one to millions of messages per second, and the other to handle incoming messages from Redis channels. This separation of concerns helps to improve performance and scalability in a distributed system.

// publish means outgoing messages, subscribe means incoming messages
export const redisPublish = new Redis({
    host: 'localhost',
    port: 6379
});


export const redisSubscribe = new Redis({
    host: 'localhost',
    port: 6379
});