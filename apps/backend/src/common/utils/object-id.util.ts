import { Types } from 'mongoose';

export const ObjectIdUtil = {
  isValid(id: string | Types.ObjectId): boolean {
    return Types.ObjectId.isValid(id);
  },
  toObjectId(id: string): Types.ObjectId {
    return new Types.ObjectId(id);
  },
  toString(id: Types.ObjectId | string): string {
    return typeof id === 'string' ? id : id.toHexString();
  },
} as const;
