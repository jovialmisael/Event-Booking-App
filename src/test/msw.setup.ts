import { setupServer } from 'msw/node';
import { HttpHandler } from 'msw';
import { beforeAll, afterEach, afterAll, beforeEach, vi } from 'vitest';

/**
 * MSW Server Factory
 * Creates a fresh MSW server instance with the provided handlers.
 * Ensures unhandled requests result in an error to catch missing mocks.
 */
export const createMSWServer = (handlers: HttpHandler[]) => {
  return setupServer(...handlers);
};

/**
 * MSW Lifecycle Management
 * Standardizes the setup, reset, and teardown of the MSW server across test suites.
 */
export const setupMSWLifecycle = (server: ReturnType<typeof setupServer>) => {
  beforeAll(() => {
    server.listen({ onUnhandledRequest: 'error' });
  });

  beforeEach(() => {
    // Optional: Reset custom handler states here if any
  });

  afterEach(() => {
    server.resetHandlers();
    vi.clearAllMocks();
  });

  afterAll(() => {
    server.close();
  });
};
