export const IDLE_LIMIT_MS = 2 * 60 * 1000;

// A missing timestamp counts as expired, so an unknown session is never kept.
export const isIdle = (lastActiveAt, now = Date.now()) =>
    !lastActiveAt || now - lastActiveAt >= IDLE_LIMIT_MS;
