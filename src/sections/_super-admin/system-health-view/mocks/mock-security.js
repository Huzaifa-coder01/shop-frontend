// ----------------------------------------------------------------------
// Security and risk mock data — the side of System Health that watches
// people rather than machines: suspicious logins, the incident log, the
// fraud rules that score transactions, and the blacklist.
//
// References line up with the rest of the panel: the same cities, the
// same gateways, the same admins.
// ----------------------------------------------------------------------

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const minutesAgo = (value) => new Date(Date.now() - value * MINUTE).toISOString();
const hoursAgo = (value) => new Date(Date.now() - value * HOUR).toISOString();
const daysAgo = (value) => new Date(Date.now() - value * DAY).toISOString();

// ----------------------------------------------------------------------
// 10. LOGIN ANOMALIES — impossible travel and new device
// ----------------------------------------------------------------------

export const LOGIN_ANOMALIES = [
  {
    id: 'LA-8821',
    type: 'Impossible travel',
    severity: 'Critical',
    account: 'huzaifa@newinsaf.pk',
    accountRole: 'Super Admin',
    fromCity: 'Lahore, PK',
    toCity: 'Kyiv, UA',
    distanceKm: 4180,
    elapsedMinutes: 42,
    impliedSpeedKph: 5971,
    device: 'Chrome 128 · Windows',
    ipAddress: '178.62.14.201',
    detectedAt: minutesAgo(18),
    status: 'Open',
    action: 'Session blocked pending confirmation',
  },
  {
    id: 'LA-8817',
    type: 'New device',
    severity: 'Warning',
    account: 'ayesha.khan@newinsaf.pk',
    accountRole: 'Finance Manager',
    fromCity: 'Karachi, PK',
    toCity: 'Karachi, PK',
    distanceKm: 0,
    elapsedMinutes: null,
    impliedSpeedKph: null,
    device: 'Safari 18 · iPhone 15',
    ipAddress: '39.40.112.7',
    detectedAt: hoursAgo(3),
    status: 'Confirmed safe',
    action: 'Owner confirmed the new phone',
  },
  {
    id: 'LA-8812',
    type: 'Impossible travel',
    severity: 'Critical',
    account: 'owner-2210@skyline.ae',
    accountRole: 'Property Owner',
    fromCity: 'Dubai, AE',
    toCity: 'Lagos, NG',
    distanceKm: 5840,
    elapsedMinutes: 96,
    impliedSpeedKph: 3650,
    device: 'Chrome 126 · Android',
    ipAddress: '197.210.44.88',
    detectedAt: hoursAgo(9),
    status: 'Open',
    action: 'Payout method locked, owner contacted',
  },
  {
    id: 'LA-8804',
    type: 'New device',
    severity: 'Warning',
    account: 'usman.tariq@newinsaf.pk',
    accountRole: 'Platform Engineer',
    fromCity: 'Islamabad, PK',
    toCity: 'Islamabad, PK',
    distanceKm: 0,
    elapsedMinutes: null,
    impliedSpeedKph: null,
    device: 'Firefox 131 · Ubuntu',
    ipAddress: '10.20.4.31',
    detectedAt: daysAgo(1),
    status: 'Confirmed safe',
    action: 'Recognised office network',
  },
  {
    id: 'LA-8799',
    type: 'Credential stuffing',
    severity: 'Critical',
    account: '48 customer accounts',
    accountRole: 'Customer',
    fromCity: 'Multiple',
    toCity: 'Multiple',
    distanceKm: null,
    elapsedMinutes: null,
    impliedSpeedKph: null,
    device: 'Headless Chrome',
    ipAddress: '45.132.0.0/22',
    detectedAt: daysAgo(2),
    status: 'Contained',
    action: 'IP range rate-limited, 48 passwords force-reset',
  },
  {
    id: 'LA-8790',
    type: 'New device',
    severity: 'Info',
    account: 'driver-1184@newinsaf.pk',
    accountRole: 'Driver',
    fromCity: 'Istanbul, TR',
    toCity: 'Istanbul, TR',
    distanceKm: 0,
    elapsedMinutes: null,
    impliedSpeedKph: null,
    device: 'New Insaf Driver 3.1.4 · Android',
    ipAddress: '88.241.19.54',
    detectedAt: daysAgo(3),
    status: 'Confirmed safe',
    action: 'Replacement handset, verified by support',
  },
];

// ----------------------------------------------------------------------
// 11. INCIDENT LOG
// ----------------------------------------------------------------------

export const INCIDENTS = [
  {
    id: 'INC-0412',
    title: 'Booking service p95 above budget',
    severity: 'SEV3',
    status: 'Investigating',
    service: 'Booking Service',
    startedAt: hoursAgo(2),
    resolvedAt: null,
    durationMinutes: null,
    commander: 'Usman Tariq',
    impact: 'Search and checkout feel slow for roughly a quarter of sessions.',
    resolution: null,
  },
  {
    id: 'INC-0411',
    title: 'FCM delivery failures',
    severity: 'SEV3',
    status: 'Monitoring',
    service: 'Firebase Cloud Messaging',
    startedAt: hoursAgo(1),
    resolvedAt: null,
    durationMinutes: null,
    commander: 'Bilal Ahmed',
    impact: 'Android push notifications delayed or dropped.',
    resolution: 'Upstream provider incident — retry queue is draining as they recover.',
  },
  {
    id: 'INC-0409',
    title: 'API gateway outage during 4.12.0 deploy',
    severity: 'SEV1',
    status: 'Resolved',
    service: 'API Gateway',
    startedAt: daysAgo(3),
    resolvedAt: daysAgo(3),
    durationMinutes: 26,
    commander: 'Usman Tariq',
    impact: 'All apps returned 503 for 26 minutes. 940 customers affected, 1,840 failed requests.',
    resolution: 'Deploy drained the load balancer target group before the new targets were healthy. Rolled back, then redeployed with a health-gated cutover. Runbook updated.',
  },
  {
    id: 'INC-0407',
    title: 'Media storage approaching quota',
    severity: 'SEV4',
    status: 'Resolved',
    service: 'Media storage (S3)',
    startedAt: daysAgo(6),
    resolvedAt: daysAgo(6),
    durationMinutes: 180,
    commander: 'Bilal Ahmed',
    impact: 'No customer impact — caught before the bucket filled.',
    resolution: 'Lifecycle policy archived 1.2 TB of media older than 24 months to cold storage.',
  },
  {
    id: 'INC-0404',
    title: 'Stripe settlement mismatch',
    severity: 'SEV2',
    status: 'Resolved',
    service: 'Payments Service',
    startedAt: daysAgo(12),
    resolvedAt: daysAgo(10),
    durationMinutes: 2880,
    commander: 'Ayesha Khan',
    impact: 'Three June charges settled by Stripe were never posted to the ledger — £640 unaccounted.',
    resolution:
      'Traced to a webhook the ledger rejected on a stale signing secret. Secret rotated, the three charges posted by hand, reconciliation run REC-0912 still open pending sign-off.',
  },
  {
    id: 'INC-0398',
    title: 'Credential stuffing attempt',
    severity: 'SEV2',
    status: 'Resolved',
    service: 'API Gateway',
    startedAt: daysAgo(2),
    resolvedAt: daysAgo(2),
    durationMinutes: 94,
    commander: 'Layla Ahmed',
    impact: '48 customer accounts saw login attempts from one IP range. No account was taken over.',
    resolution: 'Range rate-limited at the edge, affected passwords force-reset, and a velocity rule added to the fraud engine.',
  },
];

// ----------------------------------------------------------------------
// 12. FRAUD RULE ENGINE — thresholds, velocity and risk scoring
// ----------------------------------------------------------------------

export const FRAUD_RULES = [
  {
    id: 'FR-01',
    name: 'Card velocity — same card, many accounts',
    kind: 'Velocity',
    condition: 'One card used by 3+ accounts in 24h',
    threshold: 3,
    window: '24 hours',
    riskPoints: 40,
    action: 'Block and review',
    enabled: true,
    triggered24h: 12,
    falsePositives7d: 1,
  },
  {
    id: 'FR-02',
    name: 'Booking value over threshold',
    kind: 'Threshold',
    condition: 'Single booking above $5,000',
    threshold: 5000,
    window: 'Per booking',
    riskPoints: 25,
    action: 'Manual review',
    enabled: true,
    triggered24h: 6,
    falsePositives7d: 4,
  },
  {
    id: 'FR-03',
    name: 'New account, instant high-value booking',
    kind: 'Risk scoring',
    condition: 'Account under 24h old booking above $1,000',
    threshold: 1000,
    window: 'First 24 hours',
    riskPoints: 35,
    action: 'Hold payout',
    enabled: true,
    triggered24h: 18,
    falsePositives7d: 2,
  },
  {
    id: 'FR-04',
    name: 'Failed payment velocity',
    kind: 'Velocity',
    condition: '5+ declined charges from one account in 1h',
    threshold: 5,
    window: '1 hour',
    riskPoints: 30,
    action: 'Block and review',
    enabled: true,
    triggered24h: 42,
    falsePositives7d: 8,
  },
  {
    id: 'FR-05',
    name: 'Login velocity from one IP range',
    kind: 'Velocity',
    condition: '20+ login attempts from one /22 in 10 minutes',
    threshold: 20,
    window: '10 minutes',
    riskPoints: 50,
    action: 'Rate limit and alert',
    enabled: true,
    triggered24h: 2,
    falsePositives7d: 0,
  },
  {
    id: 'FR-06',
    name: 'Refund abuse',
    kind: 'Threshold',
    condition: '3+ refund requests from one customer in 30 days',
    threshold: 3,
    window: '30 days',
    riskPoints: 20,
    action: 'Manual review',
    enabled: true,
    triggered24h: 3,
    falsePositives7d: 1,
  },
  {
    id: 'FR-07',
    name: 'Mismatched billing geography',
    kind: 'Risk scoring',
    condition: 'Card country differs from booking city and device country',
    threshold: null,
    window: 'Per booking',
    riskPoints: 15,
    action: 'Score only',
    enabled: false,
    triggered24h: 0,
    falsePositives7d: 0,
  },
];

// A transaction is held once its accumulated risk points cross this line
export const RISK_THRESHOLDS = { review: 40, block: 70 };

export const RISK_DISTRIBUTION = {
  categories: ['0–19', '20–39', '40–59', '60–79', '80–100'],
  counts: [18420, 3240, 486, 142, 38],
};

// ----------------------------------------------------------------------
// 13. BLACKLIST — users, devices and payment methods
// ----------------------------------------------------------------------

export const BLACKLIST = [
  {
    id: 'BL-1042',
    entryType: 'Payment method',
    value: 'card ····4821 (fingerprint a41f88)',
    reason: 'Confirmed stolen card — three chargebacks in one week',
    addedBy: 'Layla Ahmed',
    addedAt: daysAgo(4),
    expiresAt: null,
    hits: 6,
    scope: 'Global',
  },
  {
    id: 'BL-1038',
    entryType: 'Device',
    value: '0031··9f10 (unknown terminal, Lahore)',
    reason: 'Used in the credential stuffing attempt INC-0398',
    addedBy: 'Layla Ahmed',
    addedAt: daysAgo(2),
    expiresAt: null,
    hits: 48,
    scope: 'Global',
  },
  {
    id: 'BL-1034',
    entryType: 'User',
    value: 'customer-9184@mail.com',
    reason: 'Refund abuse — 7 goodwill claims across 4 accounts',
    addedBy: 'Omar Siddiqui',
    addedAt: daysAgo(11),
    expiresAt: null,
    hits: 2,
    scope: 'Global',
  },
  {
    id: 'BL-1029',
    entryType: 'IP range',
    value: '45.132.0.0/22',
    reason: 'Credential stuffing source range',
    addedBy: 'Layla Ahmed',
    addedAt: daysAgo(2),
    expiresAt: daysAgo(-28),
    hits: 1840,
    scope: 'Global',
  },
  {
    id: 'BL-1021',
    entryType: 'User',
    value: 'owner-4471@mail.com',
    reason: 'Listed a property they do not own',
    addedBy: 'Layla Ahmed',
    addedAt: daysAgo(34),
    expiresAt: null,
    hits: 0,
    scope: 'Dubai',
  },
  {
    id: 'BL-1014',
    entryType: 'Payment method',
    value: 'card ····7712 (fingerprint be4422)',
    reason: 'Issuer reported fraud',
    addedBy: 'Ayesha Khan',
    addedAt: daysAgo(58),
    expiresAt: null,
    hits: 1,
    scope: 'Global',
  },
];

// ----------------------------------------------------------------------
// IN-MEMORY STORE
// ----------------------------------------------------------------------

let anomalies = [...LOGIN_ANOMALIES];
let incidents = [...INCIDENTS];
let fraudRules = [...FRAUD_RULES];
let blacklist = [...BLACKLIST];

export const getLoginAnomalies = () => anomalies;
export const getIncidents = () => incidents;
export const getFraudRules = () => fraudRules;
export const getBlacklist = () => blacklist;

// --- 10. login anomalies ---

export function resolveAnomaly(anomalyId, status, actor = 'Super Admin') {
  anomalies = anomalies.map((item) => (item.id === anomalyId ? { ...item, status, reviewedBy: actor } : item));
  return anomalies;
}

// --- 11. incidents ---

export function resolveIncident(incidentId, resolution, actor = 'Super Admin') {
  const now = new Date().toISOString();

  incidents = incidents.map((item) => {
    if (item.id !== incidentId) return item;

    const durationMinutes = Math.round((Date.now() - new Date(item.startedAt).getTime()) / MINUTE);

    return { ...item, status: 'Resolved', resolvedAt: now, durationMinutes, resolution: resolution || item.resolution, commander: item.commander ?? actor };
  });

  return incidents;
}

// --- 12. fraud rules ---

export function toggleFraudRule(ruleId) {
  fraudRules = fraudRules.map((rule) => (rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule));
  return fraudRules;
}

// --- 13. blacklist ---

export function removeFromBlacklist(entryId) {
  blacklist = blacklist.filter((entry) => entry.id !== entryId);
  return blacklist;
}
