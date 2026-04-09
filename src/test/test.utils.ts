import { expect } from 'vitest';

/**
 * Standard HTTP Methods
 */
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

/**
 * Enhanced Response Interface
 */
export interface TestResponse<T = any> {
  status: number;
  headers: Headers;
  body: T;
  rawText: string;
}

/**
 * Request Execution Helper
 * Executes a mock API request via fetch and captures all response metadata.
 */
export const executeRequest = async <T = any>(
  method: HttpMethod,
  url: string,
  options: RequestInit = {}
): Promise<TestResponse<T>> => {
  try {
    const response = await fetch(url, { ...options, method });
    const rawText = await response.text();
    let body: T | any = null;
    try {
      if (rawText) body = JSON.parse(rawText);
    } catch {
      // Not JSON
    }
    
    return {
      status: response.status,
      headers: response.headers,
      body: body as T,
      rawText
    };
  } catch (error: any) {
    console.error(`[EXEC_ERR] Request to ${url} failed:`, error);
    throw error;
  }
};

/**
 * Status Code Assertions
 */
export const assertStatus = (response: TestResponse, expectedStatus: number) => {
  expect(response.status).toBe(expectedStatus);
};

/**
 * Content-Type Header Assertion
 */
export const assertContentTypeJson = (response: TestResponse) => {
  expect(response.headers.get('content-type')).toContain('application/json');
};

/**
 * Cache-Control Assertion Helper
 */
export const assertCacheControl = (response: TestResponse, expectations: { maxAge?: number, noCache?: boolean }) => {
  const cacheHeader = response.headers.get('cache-control');
  expect(cacheHeader).toBeDefined();
  
  if (expectations.noCache) {
    expect(cacheHeader).toContain('no-store');
  }

  if (expectations.maxAge !== undefined) {
    expect(cacheHeader).toContain(`max-age=${expectations.maxAge}`);
  }
};

/**
 * Retry-After Header Assertion
 */
export const assertRetryAfter = (response: TestResponse, expected?: string) => {
  const retryAfter = response.headers.get('retry-after');
  expect(retryAfter).toBeDefined();
  if (expected) {
    expect(retryAfter).toBe(expected);
  }
};

/**
 * Body Structure Assertion Helper
 */
export const assertBodyShape = <T>(body: any, keys: (keyof T)[]) => {
  keys.forEach(key => {
    expect(body).toHaveProperty(key as string);
  });
};
