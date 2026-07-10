import { ApiResponse, ErrorResponse, MetaResponse, PaginationResponse } from './index';

describe('Response Models', () => {
  it('should instantiate ApiResponse successfully', () => {
    const res = new ApiResponse({ id: 1 }, { key: 'value' });
    expect(res.success).toBe(true);
    expect(res.data).toEqual({ id: 1 });
    expect(res.meta).toEqual({ key: 'value' });
    expect(res.timestamp).toBeDefined();
  });

  it('should instantiate ErrorResponse successfully', () => {
    const res = new ErrorResponse({
      code: 'TEST_ERROR',
      message: 'Failed check',
      details: 'some details',
    });
    expect(res.success).toBe(false);
    expect(res.error.code).toBe('TEST_ERROR');
    expect(res.error.message).toBe('Failed check');
    expect(res.error.details).toBe('some details');
  });

  it('should instantiate MetaResponse successfully', () => {
    const meta = new MetaResponse(100, 10, 0);
    expect(meta.total).toBe(100);
    expect(meta.limit).toBe(10);
    expect(meta.offset).toBe(0);
  });

  it('should instantiate PaginationResponse successfully', () => {
    const res = new PaginationResponse([{ id: 1 }], { total: 100, limit: 10, offset: 0 });
    expect(res.success).toBe(true);
    expect(res.data).toEqual([{ id: 1 }]);
    expect(res.meta).toEqual({ total: 100, limit: 10, offset: 0 });
  });
});
