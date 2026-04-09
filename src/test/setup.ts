import '@testing-library/jest-dom';
import { afterAll, afterEach, beforeAll, vi } from 'vitest';
import { setupServer } from 'msw/node';
import { handlers } from '../mocks/handlers';

export const server = setupServer(...handlers);

// Performance Monitoring for Mock Setup
server.events.on('request:start', ({ request }) => {
  (request as any).startTime = performance.now();
});

server.events.on('response:mocked', ({ request, response }) => {
  const duration = performance.now() - (request as any).startTime;
  if (duration > 50) { // Threshold for "unexpected latency"
    console.warn(`[PERF_WARN] Mock response for ${request.url} took ${duration.toFixed(2)}ms`);
  }
});

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => {
  server.resetHandlers();
  vi.clearAllMocks();
  localStorage.clear();
});
afterAll(() => server.close());

// Mocking Framer Motion (reduces console noise and prevents animation timeouts)
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
    span: ({ children, ...props }: any) => <span {...props}>{children}</span>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));
