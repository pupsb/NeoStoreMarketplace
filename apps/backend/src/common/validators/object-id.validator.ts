import { z } from 'zod';
import { ObjectIdUtil } from '../utils/object-id.util';

export const objectIdSchema = z
  .string()
  .refine((val) => ObjectIdUtil.isValid(val), { message: 'Invalid MongoDB ObjectId' });
