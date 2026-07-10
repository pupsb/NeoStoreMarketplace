import { DateUtil, ObjectIdUtil, PaginationUtil, StringUtil } from './index';
import { Types } from 'mongoose';

describe('Shared Utilities', () => {
  describe('DateUtil', () => {
    it('should validate valid date string', () => {
      expect(DateUtil.isValidDate('2026-07-10T00:00:00.000Z')).toBe(true);
    });

    it('should validate invalid date string', () => {
      expect(DateUtil.isValidDate('invalid-date')).toBe(false);
    });

    it('should add days correctly', () => {
      const date = new Date('2026-07-10T00:00:00.000Z');
      const updated = DateUtil.addDays(date, 5);
      expect(updated.toISOString()).toBe('2026-07-15T00:00:00.000Z');
    });
  });

  describe('ObjectIdUtil', () => {
    it('should validate valid hex string ObjectId', () => {
      const validHex = new Types.ObjectId().toHexString();
      expect(ObjectIdUtil.isValid(validHex)).toBe(true);
    });

    it('should validate invalid hex string', () => {
      expect(ObjectIdUtil.isValid('invalid-hex')).toBe(false);
    });

    it('should convert string to ObjectId', () => {
      const hex = new Types.ObjectId().toHexString();
      const objId = ObjectIdUtil.toObjectId(hex);
      expect(objId).toBeInstanceOf(Types.ObjectId);
      expect(objId.toHexString()).toBe(hex);
    });
  });

  describe('PaginationUtil', () => {
    it('should calculate offset correctly', () => {
      expect(PaginationUtil.getOffset(1, 10)).toBe(0);
      expect(PaginationUtil.getOffset(3, 10)).toBe(20);
    });

    it('should calculate total pages correctly', () => {
      expect(PaginationUtil.getTotalPages(100, 10)).toBe(10);
      expect(PaginationUtil.getTotalPages(105, 10)).toBe(11);
    });
  });

  describe('StringUtil', () => {
    it('should slugify texts correctly', () => {
      expect(StringUtil.slugify('Hello World!')).toBe('hello-world');
      expect(StringUtil.slugify('  NestJS  Framework  ')).toBe('nestjs-framework');
    });

    it('should truncate strings correctly', () => {
      expect(StringUtil.truncate('Hello World', 5)).toBe('Hello...');
      expect(StringUtil.truncate('Hello', 10)).toBe('Hello');
    });
  });
});
