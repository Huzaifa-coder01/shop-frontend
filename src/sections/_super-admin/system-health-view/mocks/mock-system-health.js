// ----------------------------------------------------------------------
// System Health mock data.
//
// Timestamps are relative to "now" so statuses (maintenance windows,
// credential rotation, alert ages) stay believable whenever the panel is
// opened. Figures line up with the rest of the panel: the same 8 live
// cities, the same payout batch and reconciliation run the finance
// module is waiting on.
// ----------------------------------------------------------------------

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const minutesAgo = (value) => new Date(Date.now() - value * MINUTE).toISOString();
const hoursAgo = (value) => new Date(Date.now() - value * HOUR).toISOString();
const daysAgo = (value) => new Date(Date.now() - value * DAY).toISOString();
const hoursFromNow = (value) => new Date(Date.now() + value * HOUR).toISOString();
const daysFromNow = (value) => new Date(Date.now() + value * DAY).toISOString();

// ----------------------------------------------------------------------
// 1. LIVE SERVICE HEALTH — API, database, queue, storage (and push)
// ----------------------------------------------------------------------

export const SERVICES = [
  {
    id: 'SVC-API-GW',
    name: 'API Gateway',
    group: 'api',
    region: 'eu-west-1',
    status: 'Operational',
    p50Ms: 84,
    p95Ms: 212,
    p99Ms: 410,
    errorRatePct: 0.12,
    requestsPerMin: 14820,
    uptime24h: 100,
    uptime30d: 99.98,
    lastCheckedAt: minutesAgo(1),
  },
  {
    id: 'SVC-BOOKING',
    name: 'Booking Service',
    group: 'api',
    region: 'eu-west-1',
    status: 'Degraded',
    p50Ms: 268,
    p95Ms: 684,
    p99Ms: 1840,
    errorRatePct: 2.4,
    requestsPerMin: 6240,
    uptime24h: 99.4,
    uptime30d: 99.82,
    lastCheckedAt: minutesAgo(1),
    note: 'Elevated p95 since the 4.12.0 rollout — the search fan-out is no longer cached.',
  },
  {
    id: 'SVC-PAY',
    name: 'Payments Service',
    group: 'api',
    region: 'eu-west-1',
    status: 'Operational',
    p50Ms: 132,
    p95Ms: 298,
    p99Ms: 604,
    errorRatePct: 0.31,
    requestsPerMin: 2180,
    uptime24h: 100,
    uptime30d: 99.96,
    lastCheckedAt: minutesAgo(1),
  },
  {
    id: 'SVC-SEARCH',
    name: 'Search & Availability',
    group: 'api',
    region: 'eu-west-1',
    status: 'Operational',
    p50Ms: 148,
    p95Ms: 341,
    p99Ms: 712,
    errorRatePct: 0.42,
    requestsPerMin: 9640,
    uptime24h: 100,
    uptime30d: 99.93,
    lastCheckedAt: minutesAgo(2),
  },
  {
    id: 'SVC-PG-PRIMARY',
    name: 'PostgreSQL — primary',
    group: 'database',
    region: 'eu-west-1',
    status: 'Operational',
    p50Ms: 6,
    p95Ms: 18,
    p99Ms: 62,
    errorRatePct: 0.01,
    requestsPerMin: 48200,
    uptime24h: 100,
    uptime30d: 99.99,
    lastCheckedAt: minutesAgo(1),
    connections: 148,
    connectionLimit: 300,
    replicationLagSec: 0,
    diskUsedPct: 62,
  },
  {
    id: 'SVC-PG-REPLICA',
    name: 'PostgreSQL — read replica',
    group: 'database',
    region: 'eu-central-1',
    status: 'Degraded',
    p50Ms: 9,
    p95Ms: 44,
    p99Ms: 180,
    errorRatePct: 0.02,
    requestsPerMin: 26400,
    uptime24h: 99.9,
    uptime30d: 99.94,
    lastCheckedAt: minutesAgo(1),
    connections: 96,
    connectionLimit: 200,
    replicationLagSec: 42,
    diskUsedPct: 66,
    note: 'Replication lag is above the 30s budget during the nightly reindex.',
  },
  {
    id: 'SVC-REDIS',
    name: 'Redis cluster',
    group: 'database',
    region: 'eu-west-1',
    status: 'Operational',
    p50Ms: 1,
    p95Ms: 3,
    p99Ms: 11,
    errorRatePct: 0,
    requestsPerMin: 96400,
    uptime24h: 100,
    uptime30d: 100,
    lastCheckedAt: minutesAgo(1),
    connections: 412,
    connectionLimit: 1000,
    diskUsedPct: 0,
  },
  {
    id: 'SVC-WORKERS',
    name: 'Job workers',
    group: 'queue',
    region: 'eu-west-1',
    status: 'Degraded',
    p50Ms: 940,
    p95Ms: 4200,
    p99Ms: 12400,
    errorRatePct: 3.1,
    requestsPerMin: 1840,
    uptime24h: 99.8,
    uptime30d: 99.91,
    lastCheckedAt: minutesAgo(2),
    note: 'The payouts queue is draining more slowly than it fills.',
  },
  {
    id: 'SVC-SCHEDULER',
    name: 'Cron scheduler',
    group: 'queue',
    region: 'eu-west-1',
    status: 'Operational',
    p50Ms: 22,
    p95Ms: 84,
    p99Ms: 210,
    errorRatePct: 0.2,
    requestsPerMin: 42,
    uptime24h: 100,
    uptime30d: 99.97,
    lastCheckedAt: minutesAgo(3),
  },
  {
    id: 'SVC-MEDIA',
    name: 'Media storage (S3)',
    group: 'storage',
    region: 'eu-west-1',
    status: 'Operational',
    p50Ms: 48,
    p95Ms: 164,
    p99Ms: 420,
    errorRatePct: 0.08,
    requestsPerMin: 5240,
    uptime24h: 100,
    uptime30d: 99.99,
    lastCheckedAt: minutesAgo(2),
  },
  {
    id: 'SVC-CDN',
    name: 'CDN edge',
    group: 'storage',
    region: 'global',
    status: 'Operational',
    p50Ms: 18,
    p95Ms: 62,
    p99Ms: 190,
    errorRatePct: 0.04,
    requestsPerMin: 84200,
    uptime24h: 100,
    uptime30d: 99.98,
    lastCheckedAt: minutesAgo(1),
  },
  {
    id: 'SVC-FCM',
    name: 'Firebase Cloud Messaging',
    group: 'push',
    region: 'global',
    status: 'Degraded',
    p50Ms: 210,
    p95Ms: 1240,
    p99Ms: 3800,
    errorRatePct: 4.8,
    requestsPerMin: 620,
    uptime24h: 99.2,
    uptime30d: 99.71,
    lastCheckedAt: minutesAgo(2),
    note: 'Upstream provider incident — Android delivery is retrying.',
  },
  {
    id: 'SVC-APNS',
    name: 'Apple Push (APNs)',
    group: 'push',
    region: 'global',
    status: 'Operational',
    p50Ms: 96,
    p95Ms: 280,
    p99Ms: 640,
    errorRatePct: 0.6,
    requestsPerMin: 480,
    uptime24h: 100,
    uptime30d: 99.95,
    lastCheckedAt: minutesAgo(2),
  },
];

// ----------------------------------------------------------------------
// 2. UPTIME & RESPONSE TIME
// ----------------------------------------------------------------------

// 24 hourly points, oldest first — the evening booking peak is visible
export const LATENCY_SERIES = {
  categories: Array.from({ length: 24 }, (_, index) => new Date(Date.now() - (23 - index) * HOUR).toISOString()),
  series: [
    { name: 'p50', data: [78, 74, 71, 69, 72, 76, 88, 104, 128, 142, 138, 132, 126, 134, 148, 162, 176, 188, 174, 152, 128, 108, 94, 84] },
    { name: 'p95', data: [196, 188, 180, 176, 184, 198, 232, 286, 348, 402, 388, 366, 342, 372, 418, 468, 524, 586, 512, 436, 348, 286, 238, 212] },
    { name: 'p99', data: [402, 386, 372, 364, 380, 408, 468, 562, 684, 780, 748, 706, 664, 718, 806, 902, 1020, 1140, 996, 848, 684, 562, 468, 410] },
  ],
};

export const UPTIME_SERIES = {
  categories: Array.from({ length: 30 }, (_, index) => new Date(Date.now() - (29 - index) * DAY).toISOString()),
  series: [
    {
      name: 'Uptime',
      data: [100, 100, 99.98, 100, 100, 99.82, 100, 100, 100, 99.96, 100, 100, 100, 99.74, 100, 100, 100, 100, 99.99, 100, 100, 99.91, 100, 100, 100, 100, 99.88, 100, 100, 99.96],
    },
  ],
};

export const ALERT_RULES = [
  {
    id: 'AR-001',
    name: 'API uptime below SLO',
    metric: 'uptime',
    threshold: 99.9,
    scope: 'SVC-API-GW',
    scopeLabel: 'API Gateway',
    channels: ['pager', 'slack', 'email'],
    enabled: true,
    triggered30d: 2,
    lastTriggeredAt: daysAgo(3),
  },
  {
    id: 'AR-002',
    name: 'Booking p95 over 400ms',
    metric: 'p95',
    threshold: 400,
    scope: 'SVC-BOOKING',
    scopeLabel: 'Booking Service',
    channels: ['slack', 'email'],
    enabled: true,
    triggered30d: 9,
    lastTriggeredAt: hoursAgo(2),
  },
  {
    id: 'AR-003',
    name: 'Payments error rate over 1%',
    metric: 'error_rate',
    threshold: 1,
    scope: 'SVC-PAY',
    scopeLabel: 'Payments Service',
    channels: ['pager', 'sms', 'slack'],
    enabled: true,
    triggered30d: 0,
    lastTriggeredAt: daysAgo(26),
  },
  {
    id: 'AR-004',
    name: 'Payout queue backlog',
    metric: 'queue_depth',
    threshold: 500,
    scope: 'Q-PAYOUTS',
    scopeLabel: 'payouts queue',
    channels: ['slack', 'email'],
    enabled: true,
    triggered30d: 4,
    lastTriggeredAt: hoursAgo(5),
  },
  {
    id: 'AR-005',
    name: 'Media storage over 85%',
    metric: 'storage',
    threshold: 85,
    scope: 'BKT-MEDIA',
    scopeLabel: 'newinsaf-media',
    channels: ['email'],
    enabled: true,
    triggered30d: 1,
    lastTriggeredAt: daysAgo(6),
  },
  {
    id: 'AR-006',
    name: 'Push failure rate over 2%',
    metric: 'error_rate',
    threshold: 2,
    scope: 'SVC-FCM',
    scopeLabel: 'Firebase Cloud Messaging',
    channels: ['slack'],
    enabled: false,
    triggered30d: 0,
    lastTriggeredAt: daysAgo(41),
  },
];

export const ALERT_EVENTS = [
  {
    id: 'AL-4821',
    ruleId: 'AR-002',
    rule: 'Booking p95 over 400ms',
    severity: 'Warning',
    status: 'Firing',
    service: 'Booking Service',
    value: 684,
    threshold: 400,
    unit: 'ms',
    startedAt: hoursAgo(2),
    acknowledgedBy: null,
    note: 'Search fan-out left uncached after 4.12.0.',
  },
  {
    id: 'AL-4820',
    ruleId: 'AR-004',
    rule: 'Payout queue backlog',
    severity: 'Warning',
    status: 'Acknowledged',
    service: 'Job workers',
    value: 1284,
    threshold: 500,
    unit: 'jobs',
    startedAt: hoursAgo(5),
    acknowledgedBy: 'Ayesha Khan',
    acknowledgedAt: hoursAgo(4),
    note: 'Scaling workers for the batch window.',
  },
  {
    id: 'AL-4819',
    ruleId: 'AR-006',
    rule: 'Push failure rate over 2%',
    severity: 'Error',
    status: 'Firing',
    service: 'Firebase Cloud Messaging',
    value: 4.8,
    threshold: 2,
    unit: '%',
    startedAt: hoursAgo(1),
    acknowledgedBy: null,
    note: 'Upstream provider incident.',
  },
  {
    id: 'AL-4816',
    ruleId: 'AR-005',
    rule: 'Media storage over 85%',
    severity: 'Warning',
    status: 'Resolved',
    service: 'Media storage (S3)',
    value: 86,
    threshold: 85,
    unit: '%',
    startedAt: daysAgo(6),
    resolvedAt: daysAgo(6),
    acknowledgedBy: 'Bilal Ahmed',
    note: 'A lifecycle policy archived 1.2 TB of old media.',
  },
  {
    id: 'AL-4812',
    ruleId: 'AR-001',
    rule: 'API uptime below SLO',
    severity: 'Fatal',
    status: 'Resolved',
    service: 'API Gateway',
    value: 99.74,
    threshold: 99.9,
    unit: '%',
    startedAt: daysAgo(3),
    resolvedAt: daysAgo(3),
    acknowledgedBy: 'Usman Tariq',
    note: 'Load balancer target group drained during a bad deploy. Rolled back.',
  },
];

// ----------------------------------------------------------------------
// 3. ERROR & EXCEPTION LOG
// ----------------------------------------------------------------------

export const ERROR_LOGS = [
  {
    id: 'ERR-90412',
    severity: 'Fatal',
    service: 'Payments Service',
    environment: 'production',
    type: 'GatewayTimeoutError',
    message: 'Stripe charge confirmation timed out after 30000ms',
    file: 'src/payments/gateway/stripe-client.js:184',
    count: 12,
    users: 12,
    firstSeenAt: hoursAgo(9),
    lastSeenAt: minutesAgo(24),
    requestId: 'req_9f2c4a81',
    resolved: false,
  },
  {
    id: 'ERR-90407',
    severity: 'Error',
    service: 'Booking Service',
    environment: 'production',
    type: 'ValidationError',
    message: 'Cannot create combo booking: the car availability window does not overlap the stay dates',
    file: 'src/booking/combo/validate-window.js:62',
    count: 148,
    users: 96,
    firstSeenAt: daysAgo(2),
    lastSeenAt: minutesAgo(6),
    requestId: 'req_31ab77de',
    resolved: false,
  },
  {
    id: 'ERR-90401',
    severity: 'Error',
    service: 'Firebase Cloud Messaging',
    environment: 'production',
    type: 'PushDeliveryError',
    message: 'FCM responded 502 for 412 device tokens',
    file: 'src/notifications/push/fcm-sender.js:96',
    count: 412,
    users: 412,
    firstSeenAt: hoursAgo(1),
    lastSeenAt: minutesAgo(2),
    requestId: 'req_ac41f0b2',
    resolved: false,
  },
  {
    id: 'ERR-90388',
    severity: 'Warning',
    service: 'Search & Availability',
    environment: 'production',
    type: 'CacheMissStorm',
    message: 'availability:lahore missed 8,420 times in 60s',
    file: 'src/search/cache/availability-cache.js:41',
    count: 8420,
    users: 1240,
    firstSeenAt: hoursAgo(4),
    lastSeenAt: minutesAgo(38),
    requestId: 'req_77c1b904',
    resolved: false,
  },
  {
    id: 'ERR-90376',
    severity: 'Error',
    service: 'Job workers',
    environment: 'production',
    type: 'PayoutBatchError',
    message: 'Batch PB-0913 failed: beneficiary IBAN rejected by HBL Pay',
    file: 'src/payouts/batch-runner.js:212',
    count: 3,
    users: 1,
    firstSeenAt: hoursAgo(6),
    lastSeenAt: hoursAgo(5),
    requestId: 'req_5b0d21af',
    resolved: false,
  },
  {
    id: 'ERR-90364',
    severity: 'Warning',
    service: 'PostgreSQL — read replica',
    environment: 'production',
    type: 'ReplicationLagWarning',
    message: 'Replica lag of 42s exceeds the 30s budget',
    file: 'src/db/replica-monitor.js:28',
    count: 34,
    users: 0,
    firstSeenAt: hoursAgo(7),
    lastSeenAt: minutesAgo(11),
    requestId: null,
    resolved: false,
  },
  {
    id: 'ERR-90351',
    severity: 'Error',
    service: 'API Gateway',
    environment: 'production',
    type: 'RateLimitExceeded',
    message: 'Client partner-expedia exceeded 1000 req/min on /v1/search',
    file: 'src/gateway/rate-limit.js:74',
    count: 2140,
    users: 1,
    firstSeenAt: daysAgo(1),
    lastSeenAt: minutesAgo(48),
    requestId: 'req_be92a410',
    resolved: false,
  },
  {
    id: 'ERR-90340',
    severity: 'Info',
    service: 'Cron scheduler',
    environment: 'production',
    type: 'JobSkipped',
    message: 'nightly-reconciliation skipped — the previous run was still in progress',
    file: 'src/scheduler/guard.js:19',
    count: 2,
    users: 0,
    firstSeenAt: daysAgo(1),
    lastSeenAt: hoursAgo(12),
    requestId: null,
    resolved: true,
  },
  {
    id: 'ERR-90332',
    severity: 'Fatal',
    service: 'API Gateway',
    environment: 'production',
    type: 'UpstreamUnavailable',
    message: 'All booking-service targets unhealthy during deploy 4.12.0',
    file: 'src/gateway/upstream-pool.js:140',
    count: 1840,
    users: 940,
    firstSeenAt: daysAgo(3),
    lastSeenAt: daysAgo(3),
    requestId: 'req_10ff8821',
    resolved: true,
  },
  {
    id: 'ERR-90318',
    severity: 'Warning',
    service: 'Media storage (S3)',
    environment: 'production',
    type: 'UploadRetried',
    message: 'Property photo upload retried 3 times before succeeding',
    file: 'src/media/upload.js:88',
    count: 62,
    users: 48,
    firstSeenAt: daysAgo(4),
    lastSeenAt: hoursAgo(16),
    requestId: 'req_2c9e7714',
    resolved: false,
  },
  {
    id: 'ERR-90304',
    severity: 'Error',
    service: 'Payments Service',
    environment: 'staging',
    type: 'WebhookSignatureError',
    message: 'Stripe webhook signature verification failed — stale signing secret',
    file: 'src/payments/webhooks/verify.js:33',
    count: 18,
    users: 0,
    firstSeenAt: daysAgo(5),
    lastSeenAt: daysAgo(2),
    requestId: 'req_88a1c092',
    resolved: true,
  },
  {
    id: 'ERR-90291',
    severity: 'Info',
    service: 'Booking Service',
    environment: 'production',
    type: 'DeprecatedEndpoint',
    message: '/v1/bookings/legacy called 240 times — scheduled for removal in 4.14',
    file: 'src/booking/routes/legacy.js:12',
    count: 240,
    users: 34,
    firstSeenAt: daysAgo(8),
    lastSeenAt: hoursAgo(3),
    requestId: null,
    resolved: false,
  },
];

// ----------------------------------------------------------------------
// 4. QUEUES & BACKGROUND JOBS
// ----------------------------------------------------------------------

export const QUEUES = [
  { id: 'Q-PAYOUTS', name: 'payouts', depth: 1284, throughputPerMin: 180, oldestJobAgeSec: 420, failed24h: 14, completed24h: 12480, workers: 4, paused: false },
  { id: 'Q-EMAIL', name: 'email', depth: 96, throughputPerMin: 420, oldestJobAgeSec: 18, failed24h: 6, completed24h: 84200, workers: 6, paused: false },
  { id: 'Q-PUSH', name: 'push-notifications', depth: 2140, throughputPerMin: 240, oldestJobAgeSec: 960, failed24h: 412, completed24h: 96400, workers: 4, paused: false },
  { id: 'Q-INVOICE', name: 'invoices', depth: 24, throughputPerMin: 60, oldestJobAgeSec: 42, failed24h: 1, completed24h: 3840, workers: 2, paused: false },
  { id: 'Q-MEDIA', name: 'media-processing', depth: 148, throughputPerMin: 90, oldestJobAgeSec: 120, failed24h: 8, completed24h: 9640, workers: 3, paused: false },
  { id: 'Q-EXPORT', name: 'finance-exports', depth: 0, throughputPerMin: 12, oldestJobAgeSec: 0, failed24h: 0, completed24h: 148, workers: 1, paused: true },
];

export const JOBS = [
  {
    id: 'JOB-88412',
    queue: 'payouts',
    name: 'ReleasePayoutBatch',
    status: 'Failed',
    attempts: 3,
    maxAttempts: 5,
    durationMs: 8420,
    error: 'HBL Pay rejected the beneficiary IBAN',
    reference: 'PB-0913',
    queuedAt: hoursAgo(6),
    lastAttemptAt: hoursAgo(5),
  },
  {
    id: 'JOB-88407',
    queue: 'push-notifications',
    name: 'SendCampaignPush',
    status: 'Retrying',
    attempts: 2,
    maxAttempts: 4,
    durationMs: 12400,
    error: 'FCM 502 Bad Gateway',
    reference: 'CMP-2201',
    queuedAt: hoursAgo(1),
    lastAttemptAt: minutesAgo(8),
  },
  {
    id: 'JOB-88401',
    queue: 'payouts',
    name: 'ReconcileGatewayLedger',
    status: 'Failed',
    attempts: 5,
    maxAttempts: 5,
    durationMs: 42800,
    error: 'A variance of $640 could not be auto-matched',
    reference: 'RC-0912',
    queuedAt: hoursAgo(12),
    lastAttemptAt: hoursAgo(10),
  },
  {
    id: 'JOB-88396',
    queue: 'media-processing',
    name: 'GeneratePropertyThumbnails',
    status: 'Failed',
    attempts: 1,
    maxAttempts: 3,
    durationMs: 2140,
    error: 'Source image corrupt (0 bytes)',
    reference: 'PROP-4821',
    queuedAt: hoursAgo(3),
    lastAttemptAt: hoursAgo(3),
  },
  {
    id: 'JOB-88390',
    queue: 'email',
    name: 'SendBookingConfirmation',
    status: 'Succeeded',
    attempts: 1,
    maxAttempts: 3,
    durationMs: 640,
    error: null,
    reference: 'BK-90214',
    queuedAt: minutesAgo(42),
    lastAttemptAt: minutesAgo(42),
  },
  {
    id: 'JOB-88384',
    queue: 'invoices',
    name: 'GenerateMonthlyInvoice',
    status: 'Succeeded',
    attempts: 1,
    maxAttempts: 3,
    durationMs: 4200,
    error: null,
    reference: 'INV-2209',
    queuedAt: hoursAgo(2),
    lastAttemptAt: hoursAgo(2),
  },
  {
    id: 'JOB-88377',
    queue: 'push-notifications',
    name: 'SendTripReminder',
    status: 'Queued',
    attempts: 0,
    maxAttempts: 4,
    durationMs: null,
    error: null,
    reference: 'BK-90188',
    queuedAt: minutesAgo(16),
    lastAttemptAt: null,
  },
  {
    id: 'JOB-88369',
    queue: 'payouts',
    name: 'ReleasePayoutBatch',
    status: 'Succeeded',
    attempts: 1,
    maxAttempts: 5,
    durationMs: 6240,
    error: null,
    reference: 'PB-0912',
    queuedAt: hoursAgo(20),
    lastAttemptAt: hoursAgo(20),
  },
  {
    id: 'JOB-88362',
    queue: 'media-processing',
    name: 'TranscodeTourVideo',
    status: 'Retrying',
    attempts: 2,
    maxAttempts: 3,
    durationMs: 184000,
    error: 'Worker timeout after 180s',
    reference: 'PROP-4790',
    queuedAt: hoursAgo(5),
    lastAttemptAt: hoursAgo(4),
  },
  {
    id: 'JOB-88351',
    queue: 'email',
    name: 'SendPayoutStatement',
    status: 'Failed',
    attempts: 2,
    maxAttempts: 3,
    durationMs: 1840,
    error: 'SendGrid 421 — rate limited',
    reference: 'OW-2210',
    queuedAt: hoursAgo(8),
    lastAttemptAt: hoursAgo(7),
  },
  {
    id: 'JOB-88344',
    queue: 'finance-exports',
    name: 'ExportQuickBooksJournal',
    status: 'Queued',
    attempts: 0,
    maxAttempts: 2,
    durationMs: null,
    error: null,
    reference: 'EXP-0091',
    queuedAt: hoursAgo(9),
    lastAttemptAt: null,
  },
  {
    id: 'JOB-88338',
    queue: 'invoices',
    name: 'GenerateMonthlyInvoice',
    status: 'Succeeded',
    attempts: 2,
    maxAttempts: 3,
    durationMs: 5100,
    error: null,
    reference: 'INV-2208',
    queuedAt: daysAgo(1),
    lastAttemptAt: daysAgo(1),
  },
];

// ----------------------------------------------------------------------
// 5. CACHE
// ----------------------------------------------------------------------

export const CACHE_STORES = [
  { id: 'CS-SESSION', name: 'Session store', hitRatePct: 98.4, memoryUsedMb: 1240, memoryLimitMb: 4096, keys: 148200, evictions24h: 0, region: 'eu-west-1' },
  { id: 'CS-SEARCH', name: 'Search & availability', hitRatePct: 76.2, memoryUsedMb: 6840, memoryLimitMb: 8192, keys: 940600, evictions24h: 18420, region: 'eu-west-1' },
  { id: 'CS-PRICING', name: 'Pricing & commission', hitRatePct: 94.1, memoryUsedMb: 820, memoryLimitMb: 2048, keys: 62400, evictions24h: 12, region: 'eu-west-1' },
  { id: 'CS-CDN', name: 'CDN page cache', hitRatePct: 91.8, memoryUsedMb: 0, memoryLimitMb: 0, keys: 284000, evictions24h: 640, region: 'global' },
];

export const CACHE_NAMESPACES = [
  {
    id: 'CN-01',
    store: 'CS-SEARCH',
    key: 'availability:*',
    description: 'Room and car availability windows',
    keys: 482400,
    sizeMb: 3280,
    ttlSec: 300,
    hitRatePct: 72.4,
    lastPurgedAt: hoursAgo(4),
    purgedBy: 'Usman Tariq',
  },
  {
    id: 'CN-02',
    store: 'CS-SEARCH',
    key: 'search:results:*',
    description: 'Rendered search result pages',
    keys: 318200,
    sizeMb: 2140,
    ttlSec: 120,
    hitRatePct: 81.2,
    lastPurgedAt: daysAgo(1),
    purgedBy: 'System',
  },
  {
    id: 'CN-03',
    store: 'CS-PRICING',
    key: 'commission:rules',
    description: 'Resolved commission rate per scope',
    keys: 1240,
    sizeMb: 12,
    ttlSec: 3600,
    hitRatePct: 99.1,
    lastPurgedAt: hoursAgo(9),
    purgedBy: 'Ayesha Khan',
  },
  {
    id: 'CN-04',
    store: 'CS-PRICING',
    key: 'fx:rates',
    description: 'Currency conversion rates',
    keys: 42,
    sizeMb: 1,
    ttlSec: 900,
    hitRatePct: 99.8,
    lastPurgedAt: hoursAgo(2),
    purgedBy: 'System',
  },
  {
    id: 'CN-05',
    store: 'CS-SESSION',
    key: 'session:*',
    description: 'Signed-in customer and admin sessions',
    keys: 148200,
    sizeMb: 1240,
    ttlSec: 86400,
    hitRatePct: 98.4,
    lastPurgedAt: daysAgo(12),
    purgedBy: 'System',
  },
  {
    id: 'CN-06',
    store: 'CS-CDN',
    key: 'city:landing:*',
    description: 'City landing pages',
    keys: 96,
    sizeMb: 420,
    ttlSec: 3600,
    hitRatePct: 94.2,
    lastPurgedAt: daysAgo(2),
    purgedBy: 'Bilal Ahmed',
  },
  {
    id: 'CN-07',
    store: 'CS-CDN',
    key: 'property:media:*',
    description: 'Property photo derivatives',
    keys: 283900,
    sizeMb: 18400,
    ttlSec: 604800,
    hitRatePct: 96.8,
    lastPurgedAt: daysAgo(9),
    purgedBy: 'System',
  },
  {
    id: 'CN-08',
    store: 'CS-PRICING',
    key: 'zone:surge:*',
    description: 'Seasonal and peak multipliers by zone',
    keys: 148,
    sizeMb: 4,
    ttlSec: 600,
    hitRatePct: 88.6,
    lastPurgedAt: hoursAgo(6),
    purgedBy: 'Ayesha Khan',
  },
];

// ----------------------------------------------------------------------
// 6. RATE LIMITS
// ----------------------------------------------------------------------

export const RATE_LIMITS = [
  {
    id: 'RL-01',
    scope: 'endpoint',
    target: 'POST /v1/bookings',
    limit: 60,
    window: 'minute',
    burst: 20,
    enabled: true,
    usagePct: 42,
    throttled24h: 18,
    note: 'Per authenticated customer',
  },
  {
    id: 'RL-02',
    scope: 'endpoint',
    target: 'GET /v1/search',
    limit: 300,
    window: 'minute',
    burst: 100,
    enabled: true,
    usagePct: 88,
    throttled24h: 2140,
    note: 'Highest traffic endpoint',
  },
  {
    id: 'RL-03',
    scope: 'endpoint',
    target: 'POST /v1/auth/login',
    limit: 10,
    window: 'minute',
    burst: 3,
    enabled: true,
    usagePct: 12,
    throttled24h: 340,
    note: 'Brute-force protection',
  },
  { id: 'RL-04', scope: 'endpoint', target: 'POST /v1/payments/charge', limit: 30, window: 'minute', burst: 10, enabled: true, usagePct: 24, throttled24h: 4, note: null },
  {
    id: 'RL-05',
    scope: 'endpoint',
    target: 'GET /v1/admin/*',
    limit: 600,
    window: 'minute',
    burst: 200,
    enabled: true,
    usagePct: 18,
    throttled24h: 0,
    note: 'Admin panel traffic',
  },
  {
    id: 'RL-06',
    scope: 'client',
    target: 'partner-expedia',
    limit: 1000,
    window: 'minute',
    burst: 250,
    enabled: true,
    usagePct: 96,
    throttled24h: 2140,
    note: 'Channel manager sync',
  },
  {
    id: 'RL-07',
    scope: 'client',
    target: 'partner-booking-com',
    limit: 800,
    window: 'minute',
    burst: 200,
    enabled: true,
    usagePct: 64,
    throttled24h: 96,
    note: 'Channel manager sync',
  },
  { id: 'RL-08', scope: 'client', target: 'mobile-ios', limit: 240, window: 'minute', burst: 60, enabled: true, usagePct: 52, throttled24h: 12, note: null },
  { id: 'RL-09', scope: 'client', target: 'mobile-android', limit: 240, window: 'minute', burst: 60, enabled: true, usagePct: 58, throttled24h: 24, note: null },
  {
    id: 'RL-10',
    scope: 'client',
    target: 'internal-reporting',
    limit: 50,
    window: 'hour',
    burst: 10,
    enabled: false,
    usagePct: 0,
    throttled24h: 0,
    note: 'Disabled while the warehouse backfills',
  },
];

// ----------------------------------------------------------------------
// 7. THIRD-PARTY CREDENTIALS
// ----------------------------------------------------------------------

export const CREDENTIALS = [
  {
    id: 'CRD-01',
    provider: 'Stripe',
    purpose: 'Card payments',
    keyRef: 'sk_live_****4821',
    environment: 'production',
    owner: 'Finance',
    rotatedAt: daysAgo(104),
    rotationDays: 90,
    expiresAt: null,
    lastUsedAt: minutesAgo(1),
    revoked: false,
  },
  {
    id: 'CRD-02',
    provider: 'HBL Pay',
    purpose: 'Local payouts',
    keyRef: 'hbl_live_****7712',
    environment: 'production',
    owner: 'Finance',
    rotatedAt: daysAgo(22),
    rotationDays: 90,
    expiresAt: null,
    lastUsedAt: hoursAgo(5),
    revoked: false,
  },
  {
    id: 'CRD-03',
    provider: 'Mapbox',
    purpose: 'Maps and geocoding',
    keyRef: 'pk.****9f21',
    environment: 'production',
    owner: 'Engineering',
    rotatedAt: daysAgo(58),
    rotationDays: 180,
    expiresAt: null,
    lastUsedAt: minutesAgo(3),
    revoked: false,
  },
  {
    id: 'CRD-04',
    provider: 'Twilio',
    purpose: 'SMS and OTP',
    keyRef: 'AC****1042',
    environment: 'production',
    owner: 'Engineering',
    rotatedAt: daysAgo(76),
    rotationDays: 90,
    expiresAt: daysFromNow(9),
    lastUsedAt: minutesAgo(12),
    revoked: false,
  },
  {
    id: 'CRD-05',
    provider: 'Firebase (FCM)',
    purpose: 'Android push',
    keyRef: 'svc-acct****3390',
    environment: 'production',
    owner: 'Engineering',
    rotatedAt: daysAgo(140),
    rotationDays: 365,
    expiresAt: null,
    lastUsedAt: minutesAgo(2),
    revoked: false,
  },
  {
    id: 'CRD-06',
    provider: 'Apple Push (APNs)',
    purpose: 'iOS push',
    keyRef: 'AuthKey_****P8',
    environment: 'production',
    owner: 'Engineering',
    rotatedAt: daysAgo(212),
    rotationDays: 365,
    expiresAt: daysFromNow(148),
    lastUsedAt: minutesAgo(2),
    revoked: false,
  },
  {
    id: 'CRD-07',
    provider: 'SendGrid',
    purpose: 'Transactional email',
    keyRef: 'SG.****6b10',
    environment: 'production',
    owner: 'Growth',
    rotatedAt: daysAgo(31),
    rotationDays: 90,
    expiresAt: null,
    lastUsedAt: minutesAgo(4),
    revoked: false,
  },
  {
    id: 'CRD-08',
    provider: 'AWS S3',
    purpose: 'Media storage',
    keyRef: 'AKIA****QX7A',
    environment: 'production',
    owner: 'Engineering',
    rotatedAt: daysAgo(64),
    rotationDays: 180,
    expiresAt: null,
    lastUsedAt: minutesAgo(1),
    revoked: false,
  },
  {
    id: 'CRD-09',
    provider: 'Google Identity',
    purpose: 'Social sign-in',
    keyRef: 'GOCSPX-****4c92',
    environment: 'production',
    owner: 'Engineering',
    rotatedAt: daysAgo(12),
    rotationDays: 180,
    expiresAt: null,
    lastUsedAt: minutesAgo(7),
    revoked: false,
  },
  {
    id: 'CRD-10',
    provider: 'Stripe',
    purpose: 'Card payments (sandbox)',
    keyRef: 'sk_test_****0031',
    environment: 'staging',
    owner: 'Engineering',
    rotatedAt: daysAgo(9),
    rotationDays: 180,
    expiresAt: null,
    lastUsedAt: daysAgo(2),
    revoked: false,
  },
  {
    id: 'CRD-11',
    provider: 'Meta Ads',
    purpose: 'Attribution',
    keyRef: 'EAAG****88ff',
    environment: 'production',
    owner: 'Growth',
    rotatedAt: daysAgo(220),
    rotationDays: 180,
    expiresAt: daysAgo(4),
    lastUsedAt: daysAgo(5),
    revoked: false,
  },
  {
    id: 'CRD-12',
    provider: 'Legacy SMS gateway',
    purpose: 'Retired OTP provider',
    keyRef: 'lg_****2201',
    environment: 'production',
    owner: 'Engineering',
    rotatedAt: daysAgo(400),
    rotationDays: 90,
    expiresAt: null,
    lastUsedAt: daysAgo(96),
    revoked: true,
  },
];

export const CREDENTIAL_ROTATION_LOG = [
  { id: 'CRL-9001', credentialId: 'CRD-09', provider: 'Google Identity', rotatedBy: 'Usman Tariq', rotatedAt: daysAgo(12), reason: 'Scheduled rotation' },
  { id: 'CRL-8994', credentialId: 'CRD-10', provider: 'Stripe (sandbox)', rotatedBy: 'Bilal Ahmed', rotatedAt: daysAgo(9), reason: 'Key leaked in a build log' },
  { id: 'CRL-8981', credentialId: 'CRD-02', provider: 'HBL Pay', rotatedBy: 'Ayesha Khan', rotatedAt: daysAgo(22), reason: 'Scheduled rotation' },
  { id: 'CRL-8942', credentialId: 'CRD-07', provider: 'SendGrid', rotatedBy: 'Usman Tariq', rotatedAt: daysAgo(31), reason: 'Scheduled rotation' },
  { id: 'CRL-8877', credentialId: 'CRD-03', provider: 'Mapbox', rotatedBy: 'Bilal Ahmed', rotatedAt: daysAgo(58), reason: 'Quota upgrade' },
];

// ----------------------------------------------------------------------
// 8. WEBHOOKS
// ----------------------------------------------------------------------

export const WEBHOOK_ENDPOINTS = [
  {
    id: 'WH-01',
    name: 'Stripe — payment events',
    direction: 'inbound',
    url: 'https://api.newinsaf.pk/v1/webhooks/stripe',
    events: ['charge.succeeded', 'charge.refunded', 'dispute.created'],
    successRatePct: 99.8,
    delivered24h: 4820,
    failed24h: 9,
    secretRotatedAt: daysAgo(31),
    enabled: true,
  },
  {
    id: 'WH-02',
    name: 'HBL Pay — payout status',
    direction: 'inbound',
    url: 'https://api.newinsaf.pk/v1/webhooks/hbl',
    events: ['payout.settled', 'payout.rejected'],
    successRatePct: 96.2,
    delivered24h: 640,
    failed24h: 24,
    secretRotatedAt: daysAgo(22),
    enabled: true,
  },
  {
    id: 'WH-03',
    name: 'Expedia — inventory sync',
    direction: 'outbound',
    url: 'https://partners.expedia.com/hooks/newinsaf',
    events: ['property.updated', 'availability.changed'],
    successRatePct: 88.4,
    delivered24h: 12840,
    failed24h: 1490,
    secretRotatedAt: daysAgo(96),
    enabled: true,
  },
  {
    id: 'WH-04',
    name: 'Owner portal — booking events',
    direction: 'outbound',
    url: 'https://owners.newinsaf.pk/hooks/bookings',
    events: ['booking.created', 'booking.cancelled', 'payout.released'],
    successRatePct: 99.4,
    delivered24h: 3240,
    failed24h: 18,
    secretRotatedAt: daysAgo(48),
    enabled: true,
  },
  {
    id: 'WH-05',
    name: 'Accounting export',
    direction: 'outbound',
    url: 'https://hooks.quickbooks.com/newinsaf/journal',
    events: ['journal.posted'],
    successRatePct: 100,
    delivered24h: 12,
    failed24h: 0,
    secretRotatedAt: daysAgo(14),
    enabled: true,
  },
  {
    id: 'WH-06',
    name: 'Legacy CRM bridge',
    direction: 'outbound',
    url: 'https://crm-legacy.newinsaf.pk/hooks/customer',
    events: ['customer.created'],
    successRatePct: 42.1,
    delivered24h: 0,
    failed24h: 0,
    secretRotatedAt: daysAgo(310),
    enabled: false,
  },
];

export const WEBHOOK_DELIVERIES = [
  {
    id: 'WD-77412',
    endpointId: 'WH-03',
    endpoint: 'Expedia — inventory sync',
    event: 'availability.changed',
    status: 'Failed',
    responseCode: 504,
    attempts: 4,
    durationMs: 30000,
    sentAt: minutesAgo(6),
    reference: 'PROP-4821',
  },
  {
    id: 'WD-77408',
    endpointId: 'WH-02',
    endpoint: 'HBL Pay — payout status',
    event: 'payout.rejected',
    status: 'Failed',
    responseCode: 422,
    attempts: 3,
    durationMs: 840,
    sentAt: hoursAgo(5),
    reference: 'PB-0913',
  },
  {
    id: 'WD-77401',
    endpointId: 'WH-01',
    endpoint: 'Stripe — payment events',
    event: 'dispute.created',
    status: 'Delivered',
    responseCode: 200,
    attempts: 1,
    durationMs: 142,
    sentAt: hoursAgo(2),
    reference: 'REF-20931',
  },
  {
    id: 'WD-77396',
    endpointId: 'WH-04',
    endpoint: 'Owner portal — booking events',
    event: 'payout.released',
    status: 'Delivered',
    responseCode: 200,
    attempts: 1,
    durationMs: 208,
    sentAt: hoursAgo(3),
    reference: 'PB-0912',
  },
  {
    id: 'WD-77390',
    endpointId: 'WH-03',
    endpoint: 'Expedia — inventory sync',
    event: 'property.updated',
    status: 'Replayed',
    responseCode: 200,
    attempts: 2,
    durationMs: 412,
    sentAt: hoursAgo(4),
    reference: 'PROP-4790',
  },
  {
    id: 'WD-77384',
    endpointId: 'WH-03',
    endpoint: 'Expedia — inventory sync',
    event: 'availability.changed',
    status: 'Pending',
    responseCode: null,
    attempts: 1,
    durationMs: null,
    sentAt: minutesAgo(3),
    reference: 'PROP-4802',
  },
  {
    id: 'WD-77377',
    endpointId: 'WH-01',
    endpoint: 'Stripe — payment events',
    event: 'charge.succeeded',
    status: 'Delivered',
    responseCode: 200,
    attempts: 1,
    durationMs: 96,
    sentAt: minutesAgo(11),
    reference: 'BK-90214',
  },
  {
    id: 'WD-77369',
    endpointId: 'WH-04',
    endpoint: 'Owner portal — booking events',
    event: 'booking.cancelled',
    status: 'Failed',
    responseCode: 500,
    attempts: 2,
    durationMs: 1240,
    sentAt: hoursAgo(7),
    reference: 'BK-90102',
  },
  {
    id: 'WD-77362',
    endpointId: 'WH-05',
    endpoint: 'Accounting export',
    event: 'journal.posted',
    status: 'Delivered',
    responseCode: 201,
    attempts: 1,
    durationMs: 640,
    sentAt: hoursAgo(9),
    reference: 'EXP-0091',
  },
  {
    id: 'WD-77351',
    endpointId: 'WH-02',
    endpoint: 'HBL Pay — payout status',
    event: 'payout.settled',
    status: 'Delivered',
    responseCode: 200,
    attempts: 1,
    durationMs: 184,
    sentAt: hoursAgo(12),
    reference: 'PB-0911',
  },
  {
    id: 'WD-77344',
    endpointId: 'WH-03',
    endpoint: 'Expedia — inventory sync',
    event: 'property.updated',
    status: 'Failed',
    responseCode: 429,
    attempts: 5,
    durationMs: 62,
    sentAt: hoursAgo(14),
    reference: 'PROP-4744',
  },
  {
    id: 'WD-77338',
    endpointId: 'WH-01',
    endpoint: 'Stripe — payment events',
    event: 'charge.refunded',
    status: 'Delivered',
    responseCode: 200,
    attempts: 1,
    durationMs: 118,
    sentAt: hoursAgo(18),
    reference: 'REF-20918',
  },
];

// ----------------------------------------------------------------------
// 9. PUSH NOTIFICATION SERVICE
// ----------------------------------------------------------------------

export const PUSH_PROVIDERS = [
  {
    id: 'PP-FCM',
    name: 'Firebase Cloud Messaging',
    platform: 'Android',
    status: 'Degraded',
    sent24h: 96400,
    delivered24h: 91772,
    failed24h: 4628,
    openRatePct: 18.4,
    tokensRegistered: 284100,
    invalidTokens: 6420,
    p95Ms: 1240,
  },
  {
    id: 'PP-APNS',
    name: 'Apple Push (APNs)',
    platform: 'iOS',
    status: 'Operational',
    sent24h: 74200,
    delivered24h: 73755,
    failed24h: 445,
    openRatePct: 22.1,
    tokensRegistered: 196800,
    invalidTokens: 1840,
    p95Ms: 280,
  },
  {
    id: 'PP-WEB',
    name: 'Web Push',
    platform: 'Web',
    status: 'Operational',
    sent24h: 18400,
    delivered24h: 17204,
    failed24h: 1196,
    openRatePct: 8.6,
    tokensRegistered: 62400,
    invalidTokens: 4120,
    p95Ms: 420,
  },
];

export const PUSH_SERIES = {
  categories: Array.from({ length: 14 }, (_, index) => new Date(Date.now() - (13 - index) * DAY).toISOString()),
  series: [
    { name: 'Delivered', data: [168420, 172400, 169800, 174200, 181600, 188400, 192100, 186200, 179400, 182600, 188200, 191400, 186800, 182731] },
    { name: 'Failed', data: [2140, 1980, 2240, 2060, 2420, 2180, 2340, 2260, 2480, 2620, 2840, 3120, 4280, 6269] },
  ],
};

// ----------------------------------------------------------------------
// 10. STORAGE & BANDWIDTH
// ----------------------------------------------------------------------

export const STORAGE_BUCKETS = [
  { id: 'BKT-MEDIA', name: 'newinsaf-media', purpose: 'Property and car photos', usedGb: 4820, quotaGb: 6144, objects: 2840600, growthGbPerDay: 18.4, region: 'eu-west-1' },
  { id: 'BKT-DOCS', name: 'newinsaf-documents', purpose: 'KYC and owner documents', usedGb: 862, quotaGb: 1024, objects: 148200, growthGbPerDay: 2.1, region: 'eu-west-1' },
  { id: 'BKT-INVOICE', name: 'newinsaf-invoices', purpose: 'Invoices and statements', usedGb: 184, quotaGb: 512, objects: 96400, growthGbPerDay: 0.8, region: 'eu-west-1' },
  { id: 'BKT-BACKUP', name: 'newinsaf-backups', purpose: 'Database snapshots', usedGb: 9840, quotaGb: 12288, objects: 2840, growthGbPerDay: 42.6, region: 'eu-central-1' },
  { id: 'BKT-LOGS', name: 'newinsaf-logs', purpose: 'Application and audit logs', usedGb: 1240, quotaGb: 2048, objects: 18400600, growthGbPerDay: 12.2, region: 'eu-west-1' },
  { id: 'BKT-EXPORT', name: 'newinsaf-exports', purpose: 'Finance exports', usedGb: 42, quotaGb: 256, objects: 1840, growthGbPerDay: 0.2, region: 'eu-west-1' },
];

export const BANDWIDTH_SERIES = {
  categories: Array.from({ length: 30 }, (_, index) => new Date(Date.now() - (29 - index) * DAY).toISOString()),
  series: [
    {
      name: 'Egress (GB)',
      data: [
        1840, 1920, 1780, 1960, 2140, 2480, 2620, 2180, 1940, 2020, 2240, 2380, 2640, 2820, 2460, 2180, 2340, 2520, 2740, 2960, 3180, 2840, 2420, 2560, 2680, 2920, 3240, 3480,
        3120, 2860,
      ],
    },
  ],
};

export const BANDWIDTH_SUMMARY = { egressTbMonth: 74.2, egressQuotaTb: 100, cdnOffloadPct: 91.8, costMonth: 6420 };

// ----------------------------------------------------------------------
// 11. RELEASES & VERSIONS
// ----------------------------------------------------------------------

export const RELEASES = [
  {
    id: 'REL-4120',
    app: 'Customer app — iOS',
    version: '4.12.0',
    channel: 'Production',
    releasedAt: daysAgo(3),
    adoptionPct: 62,
    crashFreePct: 99.4,
    minSupported: '4.8.0',
    notes: 'Combo booking flow, new payment sheet.',
  },
  {
    id: 'REL-4121',
    app: 'Customer app — Android',
    version: '4.12.0',
    channel: 'Production',
    releasedAt: daysAgo(3),
    adoptionPct: 54,
    crashFreePct: 98.7,
    minSupported: '4.8.0',
    notes: 'Combo booking flow. Push retry issue under investigation.',
  },
  {
    id: 'REL-4122',
    app: 'Customer app — iOS',
    version: '4.13.0',
    channel: 'Beta',
    releasedAt: daysAgo(1),
    adoptionPct: 4,
    crashFreePct: 99.8,
    minSupported: '4.8.0',
    notes: 'Seasonal pricing display.',
  },
  {
    id: 'REL-4118',
    app: 'Owner app',
    version: '2.6.1',
    channel: 'Production',
    releasedAt: daysAgo(9),
    adoptionPct: 88,
    crashFreePct: 99.6,
    minSupported: '2.4.0',
    notes: 'Payout statements and withholding breakdown.',
  },
  {
    id: 'REL-4116',
    app: 'Driver app',
    version: '3.1.4',
    channel: 'Production',
    releasedAt: daysAgo(14),
    adoptionPct: 94,
    crashFreePct: 99.2,
    minSupported: '3.0.0',
    notes: 'Service-area coverage map.',
  },
  {
    id: 'REL-4124',
    app: 'Driver app',
    version: '3.2.0',
    channel: 'Beta',
    releasedAt: hoursAgo(20),
    adoptionPct: 2,
    crashFreePct: 100,
    minSupported: '3.0.0',
    notes: 'Zone-based dispatch.',
  },
  {
    id: 'REL-4125',
    app: 'Admin panel (web)',
    version: '1.9.2',
    channel: 'Production',
    releasedAt: hoursAgo(6),
    adoptionPct: 100,
    crashFreePct: 100,
    minSupported: '1.9.2',
    notes: 'Commission master, cities & zones.',
  },
  {
    id: 'REL-4119',
    app: 'Platform API',
    version: '4.12.0',
    channel: 'Production',
    releasedAt: daysAgo(3),
    adoptionPct: 100,
    crashFreePct: 99.9,
    minSupported: '4.10.0',
    notes: 'Combo pricing endpoints.',
  },
  {
    id: 'REL-4117',
    app: 'Platform API',
    version: '4.11.3',
    channel: 'Rollback',
    releasedAt: daysAgo(3),
    adoptionPct: 0,
    crashFreePct: 99.9,
    minSupported: '4.10.0',
    notes: 'Rolled back after the gateway outage, then re-deployed as 4.12.0.',
  },
  {
    id: 'REL-4110',
    app: 'Customer app — Android',
    version: '4.11.2',
    channel: 'Production',
    releasedAt: daysAgo(24),
    adoptionPct: 38,
    crashFreePct: 99.1,
    minSupported: '4.8.0',
    notes: 'Bug fixes.',
  },
];

// ----------------------------------------------------------------------
// 12. MAINTENANCE WINDOWS
// ----------------------------------------------------------------------

export const MAINTENANCE_WINDOWS = [
  {
    id: 'MW-041',
    title: 'Database failover drill',
    scope: 'Payments Service, PostgreSQL',
    impact: 'Partial',
    description: 'Primary promoted to the eu-central replica. Payments queue during the switch.',
    startsAt: hoursFromNow(30),
    endsAt: hoursFromNow(31.5),
    noticeChannels: ['in_app', 'email', 'status_page'],
    noticeSentAt: daysAgo(2),
    createdBy: 'Usman Tariq',
    cancelled: false,
  },
  {
    id: 'MW-040',
    title: 'Search index rebuild',
    scope: 'Search & Availability',
    impact: 'Degraded',
    description: 'Availability results may be up to 10 minutes stale.',
    startsAt: hoursAgo(1),
    endsAt: hoursFromNow(2),
    noticeChannels: ['in_app', 'status_page'],
    noticeSentAt: daysAgo(1),
    createdBy: 'Bilal Ahmed',
    cancelled: false,
  },
  {
    id: 'MW-039',
    title: 'Media storage lifecycle migration',
    scope: 'Media storage (S3)',
    impact: 'None',
    description: 'Archiving media older than 24 months to cold storage.',
    startsAt: daysFromNow(6),
    endsAt: daysFromNow(6.25),
    noticeChannels: ['status_page'],
    noticeSentAt: null,
    createdBy: 'Bilal Ahmed',
    cancelled: false,
  },
  {
    id: 'MW-038',
    title: 'Payment gateway certificate renewal',
    scope: 'Payments Service',
    impact: 'Full',
    description: 'Card payments unavailable for roughly 20 minutes.',
    startsAt: daysAgo(11),
    endsAt: daysAgo(11),
    noticeChannels: ['in_app', 'email', 'push', 'status_page'],
    noticeSentAt: daysAgo(14),
    createdBy: 'Ayesha Khan',
    cancelled: false,
  },
  {
    id: 'MW-037',
    title: 'Worker fleet resize',
    scope: 'Job workers',
    impact: 'None',
    description: 'Cancelled — handled by autoscaling instead.',
    startsAt: daysFromNow(2),
    endsAt: daysFromNow(2.2),
    noticeChannels: ['status_page'],
    noticeSentAt: daysAgo(3),
    createdBy: 'Usman Tariq',
    cancelled: true,
  },
];

// ----------------------------------------------------------------------
// IN-MEMORY STORE
//
// The module mutates these copies so a retry, a purge, a rotation or a
// replay is still there when you switch tabs and come back.
// ----------------------------------------------------------------------

let jobs = [...JOBS];
let queues = [...QUEUES];
let namespaces = [...CACHE_NAMESPACES];
let rateLimits = [...RATE_LIMITS];
let credentials = [...CREDENTIALS];
let rotationLog = [...CREDENTIAL_ROTATION_LOG];
let deliveries = [...WEBHOOK_DELIVERIES];
let alerts = [...ALERT_EVENTS];
let alertRules = [...ALERT_RULES];
let maintenance = [...MAINTENANCE_WINDOWS];

let sequence = 0;
const nextId = (prefix) => {
  sequence += 1;
  return `${prefix}-${Date.now().toString().slice(-6)}${sequence}`;
};

export const getServices = () => SERVICES;
export const getJobs = () => jobs;
export const getQueues = () => queues;
export const getCacheNamespaces = () => namespaces;
export const getRateLimits = () => rateLimits;
export const getCredentials = () => credentials;
export const getRotationLog = () => rotationLog;
export const getDeliveries = () => deliveries;
export const getAlerts = () => alerts;
export const getAlertRules = () => alertRules;
export const getMaintenanceWindows = () => maintenance;

// --- 4. jobs & queues ---

export function retryJob(jobId) {
  jobs = jobs.map((job) => (job.id === jobId ? { ...job, status: 'Retrying', attempts: job.attempts + 1, lastAttemptAt: new Date().toISOString(), error: null } : job));
  return jobs;
}

export function retryJobs(jobIds) {
  jobIds.forEach(retryJob);
  return jobs;
}

export function toggleQueuePaused(queueId) {
  queues = queues.map((queue) => (queue.id === queueId ? { ...queue, paused: !queue.paused } : queue));
  return queues;
}

// --- 5. cache ---

export function purgeNamespace(namespaceId, actor = 'Super Admin') {
  namespaces = namespaces.map((namespace) =>
    namespace.id === namespaceId ? { ...namespace, keys: 0, sizeMb: 0, lastPurgedAt: new Date().toISOString(), purgedBy: actor } : namespace
  );
  return namespaces;
}

export function purgeNamespaces(namespaceIds, actor = 'Super Admin') {
  namespaceIds.forEach((id) => purgeNamespace(id, actor));
  return namespaces;
}

// --- 6. rate limits ---

export function saveRateLimit(rule) {
  rateLimits = rule.id ? rateLimits.map((item) => (item.id === rule.id ? { ...item, ...rule } : item)) : [{ ...rule, id: nextId('RL') }, ...rateLimits];
  return rateLimits;
}

export function toggleRateLimit(ruleId) {
  rateLimits = rateLimits.map((rule) => (rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule));
  return rateLimits;
}

// --- 7. credentials ---

export function rotateCredential(credentialId, actor = 'Super Admin', reason = 'Manual rotation') {
  const target = credentials.find((credential) => credential.id === credentialId);
  if (!target) return credentials;

  credentials = credentials.map((credential) =>
    credential.id === credentialId ? { ...credential, rotatedAt: new Date().toISOString(), expiresAt: null, revoked: false } : credential
  );

  rotationLog = [{ id: nextId('CRL'), credentialId, provider: target.provider, rotatedBy: actor, rotatedAt: new Date().toISOString(), reason }, ...rotationLog];

  return credentials;
}

export function revokeCredential(credentialId) {
  credentials = credentials.map((credential) => (credential.id === credentialId ? { ...credential, revoked: true } : credential));
  return credentials;
}

// --- 8. webhooks ---

export function replayDelivery(deliveryId) {
  deliveries = deliveries.map((delivery) =>
    delivery.id === deliveryId
      ? { ...delivery, status: 'Replayed', responseCode: 200, attempts: delivery.attempts + 1, sentAt: new Date().toISOString(), durationMs: 210 }
      : delivery
  );
  return deliveries;
}

export function replayDeliveries(deliveryIds) {
  deliveryIds.forEach(replayDelivery);
  return deliveries;
}

// --- 2. alerts ---

export function acknowledgeAlert(alertId, actor = 'Super Admin') {
  alerts = alerts.map((alert) => (alert.id === alertId ? { ...alert, status: 'Acknowledged', acknowledgedBy: actor, acknowledgedAt: new Date().toISOString() } : alert));
  return alerts;
}

export function resolveAlert(alertId) {
  alerts = alerts.map((alert) => (alert.id === alertId ? { ...alert, status: 'Resolved', resolvedAt: new Date().toISOString() } : alert));
  return alerts;
}

export function toggleAlertRule(ruleId) {
  alertRules = alertRules.map((rule) => (rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule));
  return alertRules;
}

// --- 12. maintenance ---

export function saveMaintenanceWindow(window) {
  maintenance = window.id
    ? maintenance.map((item) => (item.id === window.id ? { ...item, ...window } : item))
    : [{ ...window, id: nextId('MW'), cancelled: false, noticeSentAt: null }, ...maintenance];
  return maintenance;
}

export function cancelMaintenanceWindow(windowId) {
  maintenance = maintenance.map((item) => (item.id === windowId ? { ...item, cancelled: true } : item));
  return maintenance;
}

export function sendMaintenanceNotice(windowId) {
  maintenance = maintenance.map((item) => (item.id === windowId ? { ...item, noticeSentAt: new Date().toISOString() } : item));
  return maintenance;
}
