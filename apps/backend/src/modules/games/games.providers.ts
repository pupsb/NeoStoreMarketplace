import { Provider } from '@nestjs/common';
import { Connection } from 'mongoose';
import { MONGO_CONNECTION } from '@common/constants';
import { GAME_MODEL } from './game.constants';
import { GameSchema, GAME_SCHEMA_NAME } from './schemas/game.schema';

export const gameProviders: Provider[] = [
  {
    provide: GAME_MODEL,
    useFactory: (connection: Connection) => connection.model(GAME_SCHEMA_NAME, GameSchema),
    inject: [MONGO_CONNECTION],
  },
];
