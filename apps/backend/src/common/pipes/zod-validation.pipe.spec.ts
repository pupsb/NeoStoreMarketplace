import { ZodValidationPipe } from './zod-validation.pipe';
import { z } from 'zod';
import { ValidationException } from '../exceptions/validation.exception';

import { ArgumentMetadata } from '@nestjs/common';

describe('ZodValidationPipe', () => {
  const schema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
  });
  const pipe = new ZodValidationPipe(schema);

  it('should parse valid values successfully', () => {
    const validData = { name: 'Alice', email: 'alice@example.com' };
    expect(pipe.transform(validData, {} as ArgumentMetadata)).toEqual(validData);
  });

  it('should throw ValidationException for invalid values', () => {
    const invalidData = { name: 'A', email: 'not-an-email' };
    expect(() => pipe.transform(invalidData, {} as ArgumentMetadata)).toThrow(ValidationException);
    try {
      pipe.transform(invalidData, {} as ArgumentMetadata);
    } catch (error) {
      const err = error as ValidationException;
      expect(err.details).toHaveLength(2);
      const details = err.details as { field: string; message: string }[];
      expect(details[0].field).toBe('name');
      expect(details[1].field).toBe('email');
    }
  });
});
