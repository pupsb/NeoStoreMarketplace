import { Provider } from '@nestjs/common';
import { Connection } from 'mongoose';
import { MONGO_CONNECTION } from '@common/constants';
import { CATEGORY_MODEL } from './category.constants';
import { CategorySchema } from './schemas/category.schema';

export const categoryProviders: Provider[] = [
  {
    provide: CATEGORY_MODEL,
    useFactory: (connection: Connection) => connection.model('Category', CategorySchema),
    inject: [MONGO_CONNECTION],
  },
];
