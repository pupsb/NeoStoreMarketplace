import { ConnectOptions } from 'mongoose';

export const getMongooseConfig = (): ConnectOptions => {
  return {
    autoIndex: true,
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  };
};
