// ----------------------------------------------------------------------
// Integrations mock data — only the records this module owns outright.
//
// Gateways come from Commission Master, and credentials, webhooks and
// rate limits come from System Health, so this file deliberately holds
// just the two areas nothing else tracks: API clients / devices, and the
// encryption keys protecting data at rest.
// ----------------------------------------------------------------------

const DAY = 24 * 60 * 60 * 1000;

const daysAgo = (value) => new Date(Date.now() - value * DAY).toISOString();
const minutesAgo = (value) => new Date(Date.now() - value * 60 * 1000).toISOString();

// ----------------------------------------------------------------------
// 5. API CLIENTS — the partner integrations from the rate-limit rules
// carry the same identifiers, so a throttled client is traceable here.
// ----------------------------------------------------------------------

export const API_CLIENTS = [
  {
    id: 'CLI-1001',
    name: 'New Insaf iOS App',
    clientId: 'mobile-ios',
    type: 'First-party',
    status: 'Active',
    secretLast4: '8f21',
    secretRotatedAt: daysAgo(44),
    scopes: ['bookings:read', 'bookings:write', 'payments:write', 'inventory:read'],
    owner: 'Engineering',
    requests24h: 348200,
    devices: 196800,
    ipAllowlist: null,
    lastSeenAt: minutesAgo(1),
    createdAt: daysAgo(620),
  },
  {
    id: 'CLI-1002',
    name: 'New Insaf Android App',
    clientId: 'mobile-android',
    type: 'First-party',
    status: 'Active',
    secretLast4: '4c90',
    secretRotatedAt: daysAgo(44),
    scopes: ['bookings:read', 'bookings:write', 'payments:write', 'inventory:read'],
    owner: 'Engineering',
    requests24h: 402600,
    devices: 284100,
    ipAllowlist: null,
    lastSeenAt: minutesAgo(1),
    createdAt: daysAgo(620),
  },
  {
    id: 'CLI-1003',
    name: 'Expedia Channel Manager',
    clientId: 'partner-expedia',
    type: 'Partner',
    status: 'Active',
    secretLast4: '77b2',
    secretRotatedAt: daysAgo(96),
    scopes: ['inventory:read', 'inventory:write', 'bookings:read'],
    owner: 'Partnerships',
    requests24h: 1284000,
    devices: 0,
    ipAllowlist: '52.14.0.0/16',
    lastSeenAt: minutesAgo(2),
    createdAt: daysAgo(410),
  },
  {
    id: 'CLI-1004',
    name: 'Booking.com Sync',
    clientId: 'partner-booking-com',
    type: 'Partner',
    status: 'Active',
    secretLast4: '10ae',
    secretRotatedAt: daysAgo(38),
    scopes: ['inventory:read', 'inventory:write'],
    owner: 'Partnerships',
    requests24h: 642000,
    devices: 0,
    ipAllowlist: '104.18.0.0/16',
    lastSeenAt: minutesAgo(4),
    createdAt: daysAgo(280),
  },
  {
    id: 'CLI-1005',
    name: 'Owner Portal (web)',
    clientId: 'owner-web',
    type: 'First-party',
    status: 'Active',
    secretLast4: '2d14',
    secretRotatedAt: daysAgo(22),
    scopes: ['bookings:read', 'payments:read', 'payouts:write'],
    owner: 'Engineering',
    requests24h: 84200,
    devices: 0,
    ipAllowlist: null,
    lastSeenAt: minutesAgo(1),
    createdAt: daysAgo(520),
  },
  {
    id: 'CLI-1006',
    name: 'Finance Warehouse ETL',
    clientId: 'internal-reporting',
    type: 'Internal',
    status: 'Suspended',
    secretLast4: '9910',
    secretRotatedAt: daysAgo(140),
    scopes: ['payments:read', 'admin:read'],
    owner: 'Finance',
    requests24h: 0,
    devices: 0,
    ipAllowlist: '10.20.0.0/16',
    lastSeenAt: daysAgo(6),
    createdAt: daysAgo(300),
  },
  {
    id: 'CLI-1007',
    name: 'Driver Dispatch Service',
    clientId: 'internal-dispatch',
    type: 'Internal',
    status: 'Active',
    secretLast4: 'be44',
    secretRotatedAt: daysAgo(18),
    scopes: ['bookings:read', 'users:read'],
    owner: 'Engineering',
    requests24h: 96400,
    devices: 0,
    ipAllowlist: '10.20.0.0/16',
    lastSeenAt: minutesAgo(1),
    createdAt: daysAgo(190),
  },
  {
    id: 'CLI-1008',
    name: 'Legacy CRM Bridge',
    clientId: 'legacy-crm',
    type: 'Internal',
    status: 'Revoked',
    secretLast4: '0031',
    secretRotatedAt: daysAgo(320),
    scopes: ['users:read'],
    owner: 'Growth',
    requests24h: 0,
    devices: 0,
    ipAllowlist: null,
    lastSeenAt: daysAgo(96),
    createdAt: daysAgo(700),
  },
];

// ----------------------------------------------------------------------
// 5. DEVICES — hardware registered against the platform, as opposed to
// the software clients above.
// ----------------------------------------------------------------------

export const DEVICES = [
  {
    id: 'DEV-4401',
    label: 'Lahore Airport — Kiosk 1',
    kind: 'Kiosk',
    clientId: 'owner-web',
    city: 'Lahore',
    status: 'Trusted',
    fingerprint: 'a41f··8821',
    appVersion: '4.12.0',
    lastSeenAt: minutesAgo(6),
    registeredAt: daysAgo(210),
  },
  {
    id: 'DEV-4402',
    label: 'Karachi Ops — Dispatch Tablet',
    kind: 'Tablet',
    clientId: 'internal-dispatch',
    city: 'Karachi',
    status: 'Trusted',
    fingerprint: '77b2··1094',
    appVersion: '3.1.4',
    lastSeenAt: minutesAgo(2),
    registeredAt: daysAgo(164),
  },
  {
    id: 'DEV-4403',
    label: 'Dubai Marina — Kiosk 2',
    kind: 'Kiosk',
    clientId: 'owner-web',
    city: 'Dubai',
    status: 'Pending',
    fingerprint: '10ae··4471',
    appVersion: '4.11.2',
    lastSeenAt: minutesAgo(48),
    registeredAt: daysAgo(2),
  },
  {
    id: 'DEV-4404',
    label: 'Istanbul Ops — Dispatch Tablet',
    kind: 'Tablet',
    clientId: 'internal-dispatch',
    city: 'Istanbul',
    status: 'Trusted',
    fingerprint: 'be44··2210',
    appVersion: '3.1.4',
    lastSeenAt: minutesAgo(14),
    registeredAt: daysAgo(96),
  },
  {
    id: 'DEV-4405',
    label: 'Unknown terminal — Lahore',
    kind: 'Terminal',
    clientId: 'owner-web',
    city: 'Lahore',
    status: 'Blocked',
    fingerprint: '0031··9f10',
    appVersion: '4.8.0',
    lastSeenAt: daysAgo(9),
    registeredAt: daysAgo(11),
  },
  {
    id: 'DEV-4406',
    label: 'Islamabad Ops — Dispatch Tablet',
    kind: 'Tablet',
    clientId: 'internal-dispatch',
    city: 'Islamabad',
    status: 'Trusted',
    fingerprint: '9910··6620',
    appVersion: '3.2.0',
    lastSeenAt: minutesAgo(22),
    registeredAt: daysAgo(48),
  },
];

// ----------------------------------------------------------------------
// 6. ENCRYPTION KEYS
// ----------------------------------------------------------------------

export const ENCRYPTION_KEYS = [
  {
    id: 'KEY-01',
    alias: 'payments-pii',
    purpose: 'Cardholder and payment PII at rest',
    algorithm: 'AES-256-GCM',
    provider: 'AWS KMS',
    version: 7,
    rotatedAt: daysAgo(58),
    rotationDays: 90,
    autoRotate: true,
    recordsProtected: 2840600,
    compromised: false,
    retiredAt: null,
  },
  {
    id: 'KEY-02',
    alias: 'kyc-documents',
    purpose: 'Owner and driver identity documents',
    algorithm: 'AES-256-GCM',
    provider: 'AWS KMS',
    version: 4,
    rotatedAt: daysAgo(196),
    rotationDays: 180,
    autoRotate: false,
    recordsProtected: 148200,
    compromised: false,
    retiredAt: null,
  },
  {
    id: 'KEY-03',
    alias: 'session-tokens',
    purpose: 'Signed session and refresh tokens',
    algorithm: 'ChaCha20-Poly1305',
    provider: 'HashiCorp Vault',
    version: 12,
    rotatedAt: daysAgo(12),
    rotationDays: 30,
    autoRotate: true,
    recordsProtected: 148200,
    compromised: false,
    retiredAt: null,
  },
  {
    id: 'KEY-04',
    alias: 'payout-beneficiaries',
    purpose: 'Bank account and IBAN details',
    algorithm: 'AES-256-GCM',
    provider: 'AWS KMS',
    version: 3,
    rotatedAt: daysAgo(74),
    rotationDays: 180,
    autoRotate: true,
    recordsProtected: 62400,
    compromised: false,
    retiredAt: null,
  },
  {
    id: 'KEY-05',
    alias: 'webhook-signing',
    purpose: 'Outbound webhook signatures',
    algorithm: 'RSA-4096',
    provider: 'HashiCorp Vault',
    version: 2,
    rotatedAt: daysAgo(96),
    rotationDays: 90,
    autoRotate: false,
    recordsProtected: 0,
    compromised: false,
    retiredAt: null,
  },
  {
    id: 'KEY-06',
    alias: 'media-at-rest',
    purpose: 'Property and vehicle media buckets',
    algorithm: 'AES-256-CBC',
    provider: 'Google Cloud KMS',
    version: 5,
    rotatedAt: daysAgo(120),
    rotationDays: 365,
    autoRotate: true,
    recordsProtected: 2840600,
    compromised: false,
    retiredAt: null,
  },
  {
    id: 'KEY-07',
    alias: 'legacy-exports',
    purpose: 'Retired finance export archive',
    algorithm: 'AES-256-CBC',
    provider: 'AWS KMS',
    version: 1,
    rotatedAt: daysAgo(430),
    rotationDays: 365,
    autoRotate: false,
    recordsProtected: 1840,
    compromised: false,
    retiredAt: daysAgo(40),
  },
];

export const KEY_ROTATION_LOG = [
  { id: 'KRL-501', keyId: 'KEY-03', alias: 'session-tokens', version: 12, rotatedBy: 'System', rotatedAt: daysAgo(12), reason: 'Scheduled auto-rotation' },
  { id: 'KRL-500', keyId: 'KEY-01', alias: 'payments-pii', version: 7, rotatedBy: 'Usman Tariq', rotatedAt: daysAgo(58), reason: 'Scheduled rotation' },
  { id: 'KRL-498', keyId: 'KEY-04', alias: 'payout-beneficiaries', version: 3, rotatedBy: 'Ayesha Khan', rotatedAt: daysAgo(74), reason: 'Scheduled rotation' },
  { id: 'KRL-494', keyId: 'KEY-05', alias: 'webhook-signing', version: 2, rotatedBy: 'Bilal Ahmed', rotatedAt: daysAgo(96), reason: 'Partner requested a new signing key' },
  { id: 'KRL-488', keyId: 'KEY-06', alias: 'media-at-rest', version: 5, rotatedBy: 'System', rotatedAt: daysAgo(120), reason: 'Scheduled auto-rotation' },
];

// ----------------------------------------------------------------------
// IN-MEMORY STORE
// ----------------------------------------------------------------------

let clients = [...API_CLIENTS];
let devices = [...DEVICES];
let keys = [...ENCRYPTION_KEYS];
let keyLog = [...KEY_ROTATION_LOG];

let sequence = 0;
const nextId = (prefix) => {
  sequence += 1;
  return `${prefix}-${Date.now().toString().slice(-6)}${sequence}`;
};

export const getApiClients = () => clients;
export const getDevices = () => devices;
export const getEncryptionKeys = () => keys;
export const getKeyRotationLog = () => keyLog;

// --- API clients ---

export function setClientStatus(clientId, status) {
  clients = clients.map((client) => (client.id === clientId ? { ...client, status } : client));
  return clients;
}

export function rotateClientSecret(clientId) {
  clients = clients.map((client) =>
    client.id === clientId ? { ...client, secretLast4: Math.random().toString(16).slice(2, 6), secretRotatedAt: new Date().toISOString() } : client
  );
  return clients;
}

export function saveApiClient(client) {
  clients = client.id
    ? clients.map((item) => (item.id === client.id ? { ...item, ...client } : item))
    : [
        {
          ...client,
          id: nextId('CLI'),
          status: 'Active',
          secretLast4: Math.random().toString(16).slice(2, 6),
          secretRotatedAt: new Date().toISOString(),
          requests24h: 0,
          devices: 0,
          lastSeenAt: null,
          createdAt: new Date().toISOString(),
        },
        ...clients,
      ];
  return clients;
}

// --- devices ---

export function setDeviceStatus(deviceId, status) {
  devices = devices.map((device) => (device.id === deviceId ? { ...device, status } : device));
  return devices;
}

// --- encryption keys ---

export function rotateEncryptionKey(keyId, actor = 'Super Admin', reason = 'Manual rotation') {
  const target = keys.find((key) => key.id === keyId);
  if (!target) return keys;

  const version = (target.version ?? 0) + 1;

  keys = keys.map((key) => (key.id === keyId ? { ...key, version, rotatedAt: new Date().toISOString(), compromised: false } : key));

  keyLog = [{ id: nextId('KRL'), keyId, alias: target.alias, version, rotatedBy: actor, rotatedAt: new Date().toISOString(), reason }, ...keyLog];

  return keys;
}

export function retireEncryptionKey(keyId) {
  keys = keys.map((key) => (key.id === keyId ? { ...key, retiredAt: new Date().toISOString() } : key));
  return keys;
}

export function toggleKeyAutoRotate(keyId) {
  keys = keys.map((key) => (key.id === keyId ? { ...key, autoRotate: !key.autoRotate } : key));
  return keys;
}

// ----------------------------------------------------------------------
// THE REGISTER
//
// One row per integration, whatever kind it is. Each adapter maps its
// source record onto the shared shape the table and modal read, and
// keeps `raw` so the modal can show the type-specific detail without
// every type needing its own column.
// ----------------------------------------------------------------------
