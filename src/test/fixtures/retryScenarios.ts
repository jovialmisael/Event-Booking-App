/** @scenario Double failure → Success on third attempt */
export const RETRIABLE_SUCCESS_AFTER_TWO_FAILURES = {
  sequence: [
    { status: 503, body: { message: 'Service Unavailable' } },
    { status: 503, body: { message: 'Service Unavailable' } },
    { status: 200, body: { bookedSeats: [], pricingTiers: [] } }
  ],
  timing: [500, 1000]
};

/** @scenario Permanent retriable failure (Exceeds max attempts) */
export const PERMANENT_503_EXHAUSTION = {
  status: 503,
  maxRetries: 2
};
