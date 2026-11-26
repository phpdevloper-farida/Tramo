/**
 * Navratri Experience Schedule & Environment Logic
 * 
 * Target Window:
 * START: 9 October 2026 00:00:00 IST (UTC+05:30)
 * END:   20 October 2026 00:00:00 IST (UTC+05:30)
 * 
 * Active: 9 Oct 2026 00:00:00 IST through 19 Oct 2026 23:59:59 IST
 * Inactive: Before 9 Oct 2026 00:00:00 IST
 * Inactive: At or after 20 Oct 2026 00:00:00 IST
 */

export const NAVRATRI_SCHEDULE = {
  // ISO-8601 strings with explicit +05:30 (Asia/Kolkata / IST) offset
  START_ISO: '2026-10-09T00:00:00+05:30',
  END_ISO: '2026-10-20T00:00:00+05:30',
  TIMEZONE: 'Asia/Kolkata',
  // UTC millisecond timestamps (timezone-independent absolute points in time)
  START_MS: new Date('2026-10-09T00:00:00+05:30').getTime(),
  END_MS: new Date('2026-10-20T00:00:00+05:30').getTime(),
  SESSION_STORAGE_KEY: 'tramo_navratri_2026_dismissed',
  POSTER_PATH: '/images/navratri-poster-2026.jpg'
};

/**
 * Checks whether current execution is in a strictly local development environment.
 * In a Vite production build, `import.meta.env.DEV` is statically replaced with `false`,
 * allowing tree-shaking to eliminate dev code.
 */
export function isDevelopmentEnvironment() {
  if (typeof window === 'undefined') return false;
  if (!import.meta.env.DEV) return false;

  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || host.endsWith('.local');
}

/**
 * Pure scheduling evaluation against a given millisecond timestamp.
 * Condition: currentTime >= startTime && currentTime < endTime
 */
export function isScheduleActive(timestampMs = Date.now()) {
  return timestampMs >= NAVRATRI_SCHEDULE.START_MS && timestampMs < NAVRATRI_SCHEDULE.END_MS;
}

/**
 * Formats a timestamp into readable IST string for development verification.
 */
export function formatIST(dateObjOrMs) {
  try {
    const d = typeof dateObjOrMs === 'number' ? new Date(dateObjOrMs) : dateObjOrMs;
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: NAVRATRI_SCHEDULE.TIMEZONE,
      dateStyle: 'medium',
      timeStyle: 'medium',
      hour12: true
    }).format(d);
  } catch {
    return new Date(dateObjOrMs).toISOString();
  }
}

/**
 * Dev-only simulated dates for testing the 4 required states:
 * State 1: Before Event (8 Oct 2026 12:00 PM IST)
 * State 2: During Event (10 Oct 2026 12:00 PM IST)
 * State 3: Last Moment (19 Oct 2026 23:59:59 IST)
 * State 4: After Event (20 Oct 2026 00:00:00 IST)
 */
export const DEV_TEST_STATES = {
  STATE_1_BEFORE: {
    id: 'before',
    label: 'State 1: Before Event (8 Oct 2026)',
    timestamp: new Date('2026-10-08T12:00:00+05:30').getTime(),
    expectedActive: false
  },
  STATE_2_DURING: {
    id: 'during',
    label: 'State 2: During Event (10 Oct 2026)',
    timestamp: new Date('2026-10-10T12:00:00+05:30').getTime(),
    expectedActive: true
  },
  STATE_3_LAST_MOMENT: {
    id: 'last_moment',
    label: 'State 3: Last Moment (19 Oct 23:59:59 IST)',
    timestamp: new Date('2026-10-19T23:59:59+05:30').getTime(),
    expectedActive: true
  },
  STATE_4_AFTER: {
    id: 'after',
    label: 'State 4: After Event (20 Oct 00:00:00 IST)',
    timestamp: new Date('2026-10-20T00:00:00+05:30').getTime(),
    expectedActive: false
  }
};
