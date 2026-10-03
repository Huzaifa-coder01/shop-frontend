import { buildMatrix } from '../admin-users-config';

// ----------------------------------------------------------------------
// Mock admin/internal users — the people who operate this dashboard
// (as opposed to customers, owners and drivers).
// Timestamps are relative to "now" so online status, temporary access
// and the live feed always look current.
// ----------------------------------------------------------------------

const MINUTE = 60 * 1000;
const minutesAgo = (minutes) => new Date(Date.now() - minutes * MINUTE).toISOString();
const hoursAgo = (hours) => minutesAgo(hours * 60);
const daysAgo = (days) => minutesAgo(days * 24 * 60);
const daysFromNow = (days) => new Date(Date.now() + days * 24 * 60 * MINUTE).toISOString();

// The signed-in super admin — used as the actor for audit entries and
// the checker in maker–checker when no match is found for the login email.
export const CURRENT_ADMIN_ID = 'ADM-1001';

// ----------------------------------------------------------------------
// ROLES — custom roles built with the role builder
// ----------------------------------------------------------------------

export const ROLES_DUMMY_DATA = [
  {
    id: 'ROLE-SUPER',
    name: 'Super Admin',
    department: 'operations',
    description: 'Full, unrestricted access to every module. System role — cannot be edited.',
    isSystem: true,
    permissions: buildMatrix({ '*': 'all' }),
    createdAt: daysAgo(620),
  },
  {
    id: 'ROLE-FIN-MGR',
    name: 'Finance Manager',
    department: 'finance',
    description: 'Owns refunds, payouts and reconciliation, including approvals.',
    permissions: buildMatrix({
      dashboard: ['view'],
      payments: ['view', 'edit', 'approve'],
      refunds: 'all',
      payouts: 'all',
      commission: ['view', 'edit'],
      audit_log: ['view'],
    }),
    createdAt: daysAgo(410),
  },
  {
    id: 'ROLE-FIN-ANL',
    name: 'Finance Analyst',
    department: 'finance',
    description: 'Prepares refunds and payouts for a manager to approve.',
    permissions: buildMatrix({
      dashboard: ['view'],
      payments: ['view'],
      refunds: ['view', 'create'],
      payouts: ['view', 'create'],
      commission: ['view'],
    }),
    createdAt: daysAgo(380),
  },
  {
    id: 'ROLE-SUP-LEAD',
    name: 'Support Lead',
    department: 'support',
    description: 'Runs the support desk and signs off goodwill refunds.',
    permissions: buildMatrix({
      dashboard: ['view'],
      customers: ['view', 'edit'],
      bookings: ['view', 'edit'],
      support: 'all',
      refunds: ['view', 'create', 'approve'],
      reviews_disputes: ['view'],
    }),
    createdAt: daysAgo(360),
  },
  {
    id: 'ROLE-SUP-AGT',
    name: 'Support Agent',
    department: 'support',
    description: 'Handles customer tickets and raises refund requests.',
    permissions: buildMatrix({
      customers: ['view'],
      bookings: ['view'],
      support: ['view', 'create', 'edit'],
      refunds: ['view', 'create'],
    }),
    createdAt: daysAgo(360),
  },
  {
    id: 'ROLE-MOD',
    name: 'Content Moderator',
    department: 'moderation',
    description: 'Moderates reviews, disputes and listing content.',
    permissions: buildMatrix({
      reviews_disputes: 'all',
      content: ['view', 'create', 'edit', 'delete'],
      property_owners: ['view', 'edit'],
      drivers: ['view'],
    }),
    createdAt: daysAgo(300),
  },
  {
    id: 'ROLE-OPS',
    name: 'Operations Manager',
    department: 'operations',
    description: 'Keeps bookings, listings and the fleet running day to day.',
    permissions: buildMatrix({
      dashboard: ['view'],
      bookings: 'all',
      property_owners: ['view', 'edit', 'approve'],
      drivers: ['view', 'edit', 'approve'],
      notifications: ['view', 'create', 'edit'],
    }),
    createdAt: daysAgo(290),
  },
];

// ----------------------------------------------------------------------
// PERMISSION TEMPLATES — starting points for new roles and bulk assignment
// ----------------------------------------------------------------------

export const PERMISSION_TEMPLATES = [
  {
    id: 'TPL-READONLY',
    name: 'Read-only Auditor',
    description: 'View every module, change nothing.',
    icon: 'solar:eye-bold',
    permissions: buildMatrix({ '*': ['view'] }),
  },
  {
    id: 'TPL-FIN-APPROVER',
    name: 'Finance Approver',
    description: 'Approve refunds and payouts within their limits.',
    icon: 'solar:hand-money-bold',
    permissions: buildMatrix({
      payments: ['view', 'approve'],
      refunds: ['view', 'approve'],
      payouts: ['view', 'approve'],
      commission: ['view'],
    }),
  },
  {
    id: 'TPL-SUPPORT',
    name: 'Support Desk',
    description: 'Work tickets and look up customers and bookings.',
    icon: 'solar:headphones-round-sound-bold',
    permissions: buildMatrix({
      customers: ['view'],
      bookings: ['view'],
      support: ['view', 'create', 'edit'],
    }),
  },
  {
    id: 'TPL-MODERATION',
    name: 'Moderation',
    description: 'Full control of reviews, disputes and content.',
    icon: 'solar:shield-check-bold',
    permissions: buildMatrix({ reviews_disputes: 'all', content: 'all' }),
  },
  {
    id: 'TPL-OPERATIONS',
    name: 'Operations',
    description: 'Manage bookings and approve new owners and drivers.',
    icon: 'solar:settings-bold',
    permissions: buildMatrix({
      bookings: ['view', 'edit'],
      property_owners: ['view', 'edit', 'approve'],
      drivers: ['view', 'edit', 'approve'],
    }),
  },
];

// ----------------------------------------------------------------------
// ADMINS
// ----------------------------------------------------------------------
// overrides: per-admin exceptions to their role — true grants a
// permission the role lacks, false revokes one it has.
// approvalLimits: max single refund / payout the admin may approve (USD);
// anything above goes to maker–checker.
// accessExpiresAt: set for temporary access; null means permanent.
// ----------------------------------------------------------------------

const session = (id, device, browser, ip, location, startedMinutesAgo, lastSeenMinutesAgo = 0) => ({
  id,
  device,
  browser,
  ip,
  location,
  startedAt: minutesAgo(startedMinutesAgo),
  lastSeenAt: minutesAgo(lastSeenMinutesAgo),
});

const perf = (approvalsHandled, ticketsClosed, avgResponseMins, slaMet, weeklyApprovals, weeklyTickets) => ({
  approvalsHandled,
  ticketsClosed,
  avgResponseMins,
  slaMet,
  weekly: { approvals: weeklyApprovals, tickets: weeklyTickets },
});

export const ADMIN_USERS_DUMMY_DATA = [
  {
    id: 'ADM-1001',
    name: 'Sarah Whitfield',
    email: 'superadmin@newinsaf.pk',
    phone: '+92 300 111 2233',
    department: 'operations',
    roleId: 'ROLE-SUPER',
    status: 'Active',
    overrides: {},
    approvalLimits: { refund: 50000, payout: 250000 },
    accessExpiresAt: null,
    twoFactor: true,
    sessions: [session('SES-9001', 'MacBook Pro', 'Chrome 128', '39.45.12.8', 'Lahore, PK', 95)],
    lastActiveAt: minutesAgo(0),
    performance: perf(86, 4, 11, 98, [11, 14, 9, 13, 16, 12, 11], [0, 1, 0, 1, 1, 0, 1]),
    previousPerformance: { approvalsHandled: 74, ticketsClosed: 3, slaMet: 97 },
    createdAt: daysAgo(620),
  },
  {
    id: 'ADM-1002',
    name: 'Omar Siddiqui',
    email: 'omar.siddiqui@newinsaf.pk',
    phone: '+92 301 222 4411',
    department: 'finance',
    roleId: 'ROLE-FIN-MGR',
    status: 'Active',
    overrides: {},
    approvalLimits: { refund: 10000, payout: 50000 },
    accessExpiresAt: null,
    twoFactor: true,
    sessions: [
      session('SES-9002', 'ThinkPad X1', 'Edge 127', '119.73.4.21', 'Karachi, PK', 180, 1),
      session('SES-9003', 'iPhone 15', 'New Insaf Admin iOS', '119.73.4.90', 'Karachi, PK', 40, 3),
    ],
    lastActiveAt: minutesAgo(1),
    performance: perf(214, 12, 18, 96, [28, 31, 34, 29, 36, 30, 26], [2, 1, 3, 2, 1, 2, 1]),
    previousPerformance: { approvalsHandled: 186, ticketsClosed: 10, slaMet: 94 },
    createdAt: daysAgo(410),
  },
  {
    id: 'ADM-1003',
    name: 'Hina Baig',
    email: 'hina.baig@newinsaf.pk',
    phone: '+92 302 555 7812',
    department: 'finance',
    roleId: 'ROLE-FIN-ANL',
    status: 'Active',
    overrides: { 'refunds.approve': true },
    approvalLimits: { refund: 500, payout: 0 },
    accessExpiresAt: null,
    twoFactor: true,
    sessions: [],
    lastActiveAt: minutesAgo(40),
    performance: perf(58, 6, 24, 91, [7, 9, 8, 6, 10, 9, 9], [1, 0, 1, 1, 2, 0, 1]),
    previousPerformance: { approvalsHandled: 44, ticketsClosed: 5, slaMet: 88 },
    createdAt: daysAgo(300),
  },
  {
    id: 'ADM-1004',
    name: 'Daniyal Qureshi',
    email: 'daniyal.qureshi@newinsaf.pk',
    phone: '+92 303 889 1200',
    department: 'finance',
    roleId: 'ROLE-FIN-ANL',
    status: 'Active',
    overrides: {},
    approvalLimits: { refund: 0, payout: 0 },
    accessExpiresAt: daysFromNow(5),
    twoFactor: false,
    sessions: [session('SES-9004', 'Windows PC', 'Chrome 128', '182.180.9.14', 'Islamabad, PK', 120, 2)],
    lastActiveAt: minutesAgo(2),
    performance: perf(0, 3, 32, 88, [0, 0, 0, 0, 0, 0, 0], [0, 1, 0, 0, 1, 1, 0]),
    previousPerformance: { approvalsHandled: 0, ticketsClosed: 0, slaMet: 0 },
    createdAt: daysAgo(25),
  },
  {
    id: 'ADM-1005',
    name: 'Priya Chandra',
    email: 'priya.chandra@newinsaf.pk',
    phone: '+92 304 120 9981',
    department: 'support',
    roleId: 'ROLE-SUP-LEAD',
    status: 'Active',
    overrides: {},
    approvalLimits: { refund: 1500, payout: 0 },
    accessExpiresAt: null,
    twoFactor: true,
    sessions: [session('SES-9005', 'MacBook Air', 'Safari 17', '39.50.201.7', 'Lahore, PK', 260, 0)],
    lastActiveAt: minutesAgo(0),
    performance: perf(97, 342, 9, 97, [12, 15, 14, 13, 17, 14, 12], [44, 52, 49, 47, 55, 50, 45]),
    previousPerformance: { approvalsHandled: 88, ticketsClosed: 301, slaMet: 96 },
    createdAt: daysAgo(360),
  },
  {
    id: 'ADM-1006',
    name: 'Ahmed Farooq',
    email: 'ahmed.farooq@newinsaf.pk',
    phone: '+92 305 334 7610',
    department: 'support',
    roleId: 'ROLE-SUP-AGT',
    status: 'Suspended',
    overrides: {},
    approvalLimits: { refund: 0, payout: 0 },
    accessExpiresAt: null,
    twoFactor: false,
    sessions: [],
    lastActiveAt: daysAgo(9),
    performance: perf(0, 118, 41, 72, [0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0]),
    previousPerformance: { approvalsHandled: 0, ticketsClosed: 118, slaMet: 72 },
    createdAt: daysAgo(330),
  },
  {
    id: 'ADM-1007',
    name: 'Zara Hussain',
    email: 'zara.hussain@newinsaf.pk',
    phone: '+92 306 771 2045',
    department: 'support',
    roleId: 'ROLE-SUP-AGT',
    status: 'Active',
    overrides: {},
    approvalLimits: { refund: 0, payout: 0 },
    accessExpiresAt: null,
    twoFactor: true,
    sessions: [session('SES-9007', 'Windows PC', 'Firefox 129', '110.93.14.66', 'Karachi, PK', 12, 1)],
    lastActiveAt: minutesAgo(1),
    performance: perf(0, 286, 12, 95, [0, 0, 0, 0, 0, 0, 0], [38, 41, 44, 39, 46, 42, 36]),
    previousPerformance: { approvalsHandled: 0, ticketsClosed: 244, slaMet: 92 },
    createdAt: daysAgo(210),
  },
  {
    id: 'ADM-1008',
    name: 'Usman Tariq',
    email: 'usman.tariq@newinsaf.pk',
    phone: '+92 307 442 9031',
    department: 'support',
    roleId: 'ROLE-SUP-AGT',
    status: 'Active',
    // Refund creation revoked while on probation
    overrides: { 'refunds.create': false },
    approvalLimits: { refund: 0, payout: 0 },
    accessExpiresAt: daysFromNow(1),
    twoFactor: true,
    sessions: [],
    lastActiveAt: minutesAgo(34),
    performance: perf(0, 64, 19, 89, [0, 0, 0, 0, 0, 0, 0], [8, 9, 11, 10, 9, 9, 8]),
    previousPerformance: { approvalsHandled: 0, ticketsClosed: 0, slaMet: 0 },
    createdAt: daysAgo(6),
  },
  {
    id: 'ADM-1009',
    name: 'Layla Ahmed',
    email: 'layla.ahmed@newinsaf.pk',
    phone: '+92 308 610 3377',
    department: 'moderation',
    roleId: 'ROLE-MOD',
    status: 'Active',
    overrides: {},
    approvalLimits: { refund: 0, payout: 0 },
    accessExpiresAt: null,
    twoFactor: true,
    sessions: [session('SES-9009', 'MacBook Pro', 'Chrome 128', '39.45.88.3', 'Lahore, PK', 70, 2)],
    lastActiveAt: minutesAgo(2),
    performance: perf(163, 21, 14, 94, [21, 24, 22, 25, 27, 23, 21], [3, 2, 4, 3, 3, 4, 2]),
    previousPerformance: { approvalsHandled: 141, ticketsClosed: 18, slaMet: 91 },
    createdAt: daysAgo(270),
  },
  {
    id: 'ADM-1010',
    name: 'Bilal Anwar',
    email: 'bilal.anwar@newinsaf.pk',
    phone: '+92 309 118 2254',
    department: 'moderation',
    roleId: 'ROLE-MOD',
    status: 'Inactive',
    overrides: {},
    approvalLimits: { refund: 0, payout: 0 },
    accessExpiresAt: null,
    twoFactor: false,
    sessions: [],
    lastActiveAt: daysAgo(60),
    performance: perf(0, 0, 0, 0, [0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0]),
    previousPerformance: { approvalsHandled: 0, ticketsClosed: 0, slaMet: 0 },
    createdAt: daysAgo(240),
  },
  {
    id: 'ADM-1011',
    name: 'Mehwish Raza',
    email: 'mehwish.raza@newinsaf.pk',
    phone: '+92 310 905 6612',
    department: 'moderation',
    roleId: 'ROLE-MOD',
    status: 'Active',
    overrides: {},
    approvalLimits: { refund: 0, payout: 0 },
    // Temporary cover for Eid moderation backlog — already lapsed
    accessExpiresAt: daysAgo(2),
    twoFactor: true,
    sessions: [],
    lastActiveAt: daysAgo(2),
    performance: perf(74, 9, 17, 92, [0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0]),
    previousPerformance: { approvalsHandled: 61, ticketsClosed: 7, slaMet: 90 },
    createdAt: daysAgo(16),
  },
  {
    id: 'ADM-1012',
    name: 'Hamza Riaz',
    email: 'hamza.riaz@newinsaf.pk',
    phone: '+92 311 407 8820',
    department: 'operations',
    roleId: 'ROLE-OPS',
    status: 'Active',
    overrides: {},
    approvalLimits: { refund: 0, payout: 0 },
    accessExpiresAt: null,
    twoFactor: true,
    sessions: [session('SES-9012', 'iPad Pro', 'New Insaf Admin iOS', '182.185.3.19', 'Islamabad, PK', 55, 4)],
    lastActiveAt: minutesAgo(4),
    performance: perf(131, 17, 16, 95, [17, 19, 18, 20, 22, 19, 16], [2, 3, 2, 3, 3, 2, 2]),
    previousPerformance: { approvalsHandled: 118, ticketsClosed: 15, slaMet: 93 },
    createdAt: daysAgo(250),
  },
  {
    id: 'ADM-1013',
    name: 'Ayesha Khan',
    email: 'ayesha.khan@newinsaf.pk',
    phone: '+92 312 663 0194',
    department: 'operations',
    roleId: 'ROLE-OPS',
    status: 'Active',
    overrides: {},
    approvalLimits: { refund: 0, payout: 0 },
    accessExpiresAt: null,
    twoFactor: true,
    sessions: [],
    lastActiveAt: hoursAgo(3),
    performance: perf(102, 11, 21, 93, [14, 15, 13, 16, 15, 14, 15], [1, 2, 2, 1, 2, 2, 1]),
    previousPerformance: { approvalsHandled: 96, ticketsClosed: 10, slaMet: 94 },
    createdAt: daysAgo(190),
  },
  {
    id: 'ADM-1014',
    name: 'Faisal Mirza',
    email: 'faisal.mirza@newinsaf.pk',
    phone: '+92 313 290 4471',
    department: 'finance',
    roleId: 'ROLE-FIN-MGR',
    status: 'Active',
    overrides: {},
    approvalLimits: { refund: 5000, payout: 25000 },
    accessExpiresAt: null,
    twoFactor: true,
    sessions: [],
    lastActiveAt: hoursAgo(1),
    performance: perf(176, 8, 20, 94, [24, 26, 25, 23, 28, 26, 24], [1, 1, 2, 1, 1, 1, 1]),
    previousPerformance: { approvalsHandled: 152, ticketsClosed: 7, slaMet: 92 },
    createdAt: daysAgo(200),
  },
];

// ----------------------------------------------------------------------
// MAKER–CHECKER QUEUE
// ----------------------------------------------------------------------
// `effect` is what gets applied to the admin record once a checker
// approves — the change never lands on the maker's say-so alone.
// ----------------------------------------------------------------------

export const APPROVAL_REQUESTS = [
  {
    id: 'APR-3101',
    type: 'Refund',
    makerId: 'ADM-1003',
    amount: 1240,
    target: 'Booking BK-20841 · Lahore stay',
    reason: 'Host cancelled two hours before check-in. Above maker’s $500 limit.',
    status: 'Pending',
    createdAt: minutesAgo(25),
  },
  {
    id: 'APR-3102',
    type: 'Payout',
    makerId: 'ADM-1004',
    amount: 48200,
    target: 'Payout batch PB-0913 · 186 owners',
    reason: 'Weekly owner settlement. Maker has no payout authority.',
    status: 'Pending',
    createdAt: minutesAgo(40),
  },
  {
    id: 'APR-3103',
    type: 'Limit change',
    makerId: 'ADM-1002',
    target: 'Faisal Mirza · refunds $5,000 → $10,000',
    reason: 'Covering refund approvals while Omar is on leave.',
    status: 'Pending',
    effect: { adminId: 'ADM-1014', patch: { approvalLimits: { refund: 10000, payout: 25000 } } },
    createdAt: hoursAgo(2),
  },
  {
    id: 'APR-3104',
    type: 'Deactivation',
    makerId: 'ADM-1001',
    target: 'Ahmed Farooq',
    reason: 'Suspension review complete — repeated policy breaches.',
    status: 'Pending',
    effect: { adminId: 'ADM-1006', patch: { status: 'Inactive', sessions: [] } },
    createdAt: hoursAgo(3),
  },
  {
    id: 'APR-3107',
    type: 'Payout',
    makerId: 'ADM-1003',
    amount: 7800,
    target: 'Owner OW-2210 · early release',
    reason: 'Owner hardship request, documents verified.',
    status: 'Pending',
    createdAt: hoursAgo(3),
  },
  {
    id: 'APR-3105',
    type: 'Commission change',
    makerId: 'ADM-1002',
    target: 'Cars commission 14% → 15%',
    reason: 'Aligns with Q4 pricing review.',
    status: 'Approved',
    checkerId: 'ADM-1001',
    decidedAt: hoursAgo(3),
    createdAt: hoursAgo(5),
  },
  {
    id: 'APR-3106',
    type: 'Refund',
    makerId: 'ADM-1008',
    amount: 640,
    target: 'Booking BK-20790 · Karachi car',
    reason: 'Customer reported vehicle arrived late.',
    status: 'Rejected',
    checkerId: 'ADM-1002',
    decisionNote: 'Duplicate of REF-20911, already refunded.',
    decidedAt: daysAgo(1),
    createdAt: daysAgo(1),
  },
];

// ----------------------------------------------------------------------
// LIVE ACTIVITY
// ----------------------------------------------------------------------

export const ADMIN_ACTIVITY = [
  { id: 'ACT-5010', adminId: 'ADM-1005', type: 'action', message: 'Closed ticket TK-48213 — double charge on Lahore stay', timestamp: minutesAgo(1) },
  { id: 'ACT-5009', adminId: 'ADM-1002', type: 'approval', message: 'Approved refund REF-20931 · $1,240', timestamp: minutesAgo(3) },
  { id: 'ACT-5008', adminId: 'ADM-1012', type: 'action', message: 'Approved new driver DRV-3391 in Islamabad', timestamp: minutesAgo(6) },
  { id: 'ACT-5007', adminId: 'ADM-1009', type: 'action', message: 'Removed review on listing LST-1182 for a policy breach', timestamp: minutesAgo(9) },
  { id: 'ACT-5006', adminId: 'ADM-1007', type: 'login', message: 'Signed in · Firefox on Windows · Karachi, PK', timestamp: minutesAgo(12) },
  { id: 'ACT-5005', adminId: 'ADM-1001', type: 'security', message: 'Changed approval limits for Faisal Mirza', timestamp: minutesAgo(18) },
  { id: 'ACT-5004', adminId: 'ADM-1003', type: 'view', message: 'Opened payout batch PB-0912', timestamp: minutesAgo(21) },
  { id: 'ACT-5003', adminId: 'ADM-1004', type: 'action', message: 'Prepared payout batch PB-0913 · 186 owners', timestamp: minutesAgo(27) },
  { id: 'ACT-5002', adminId: 'ADM-1008', type: 'action', message: 'Raised refund request REF-20944 · $89', timestamp: minutesAgo(34) },
  { id: 'ACT-5001', adminId: 'ADM-1013', type: 'logout', message: 'Signed out', timestamp: hoursAgo(3) },
];

// Events the live feed draws from to simulate a real-time stream
export const LIVE_ACTIVITY_POOL = [
  { adminId: 'ADM-1005', type: 'action', message: 'Closed a support ticket' },
  { adminId: 'ADM-1007', type: 'action', message: 'Replied to a customer about a delayed pickup' },
  { adminId: 'ADM-1002', type: 'approval', message: 'Approved a refund request' },
  { adminId: 'ADM-1009', type: 'action', message: 'Resolved a review dispute' },
  { adminId: 'ADM-1012', type: 'action', message: 'Approved a new property listing' },
  { adminId: 'ADM-1004', type: 'view', message: 'Opened the reconciliation report' },
  { adminId: 'ADM-1003', type: 'action', message: 'Flagged a payout for manual review' },
  { adminId: 'ADM-1001', type: 'view', message: 'Reviewed the maker–checker queue' },
];

// ----------------------------------------------------------------------
// ADMIN AUDIT TRAIL
// ----------------------------------------------------------------------
// actorId is who did it; subjectId (optional) is the admin it was done to.
// ----------------------------------------------------------------------

export const ADMIN_AUDIT_TRAIL = [
  {
    id: 'AUD-8020',
    actorId: 'ADM-1002',
    action: 'Approved refund',
    module: 'refunds',
    target: 'REF-20931 · $1,240',
    severity: 'High',
    ip: '119.73.4.21',
    timestamp: minutesAgo(3),
  },
  {
    id: 'AUD-8019',
    actorId: 'ADM-1001',
    action: 'Changed approval limits',
    module: 'admin_users',
    target: 'Faisal Mirza',
    subjectId: 'ADM-1014',
    severity: 'High',
    ip: '39.45.12.8',
    timestamp: minutesAgo(18),
  },
  {
    id: 'AUD-8018',
    actorId: 'ADM-1009',
    action: 'Deleted review',
    module: 'reviews_disputes',
    target: 'Listing LST-1182',
    severity: 'Medium',
    ip: '39.45.88.3',
    timestamp: minutesAgo(9),
  },
  {
    id: 'AUD-8017',
    actorId: 'ADM-1012',
    action: 'Approved driver',
    module: 'drivers',
    target: 'DRV-3391 · Islamabad',
    severity: 'Medium',
    ip: '182.185.3.19',
    timestamp: minutesAgo(6),
  },
  {
    id: 'AUD-8016',
    actorId: 'ADM-1004',
    action: 'Created payout batch',
    module: 'payouts',
    target: 'PB-0913 · $48,200',
    severity: 'High',
    ip: '182.180.9.14',
    timestamp: minutesAgo(27),
  },
  {
    id: 'AUD-8015',
    actorId: 'ADM-1003',
    action: 'Submitted refund for approval',
    module: 'refunds',
    target: 'BK-20841 · $1,240',
    severity: 'Medium',
    ip: '39.50.44.12',
    timestamp: minutesAgo(25),
  },
  {
    id: 'AUD-8014',
    actorId: 'ADM-1001',
    action: 'Submitted deactivation for approval',
    module: 'admin_users',
    target: 'Ahmed Farooq',
    subjectId: 'ADM-1006',
    severity: 'Critical',
    ip: '39.45.12.8',
    timestamp: hoursAgo(3),
  },
  {
    id: 'AUD-8013',
    actorId: 'ADM-1001',
    action: 'Approved commission change',
    module: 'commission',
    target: 'Cars 14% → 15%',
    severity: 'Critical',
    ip: '39.45.12.8',
    timestamp: hoursAgo(3),
  },
  {
    id: 'AUD-8012',
    actorId: 'ADM-1005',
    action: 'Exported customer data',
    module: 'customers',
    target: 'Customers CSV · 12,480 rows',
    severity: 'High',
    ip: '39.50.201.7',
    timestamp: hoursAgo(20),
  },
  { id: 'AUD-8011', actorId: 'ADM-1002', action: 'Rejected refund', module: 'refunds', target: 'BK-20790 · $640', severity: 'Medium', ip: '119.73.4.21', timestamp: daysAgo(1) },
  {
    id: 'AUD-8010',
    actorId: 'ADM-1001',
    action: 'Granted permission',
    module: 'admin_users',
    target: 'Hina Baig · Refunds › Approve',
    subjectId: 'ADM-1003',
    severity: 'High',
    ip: '39.45.12.8',
    timestamp: daysAgo(2),
  },
  {
    id: 'AUD-8009',
    actorId: 'ADM-1001',
    action: 'Revoked permission',
    module: 'admin_users',
    target: 'Usman Tariq · Refunds › Create',
    subjectId: 'ADM-1008',
    severity: 'High',
    ip: '39.45.12.8',
    timestamp: daysAgo(5),
  },
  {
    id: 'AUD-8008',
    actorId: 'ADM-1001',
    action: 'Created administrator',
    module: 'admin_users',
    target: 'Usman Tariq · temporary access',
    subjectId: 'ADM-1008',
    severity: 'Critical',
    ip: '39.45.12.8',
    timestamp: daysAgo(6),
  },
  {
    id: 'AUD-8007',
    actorId: 'ADM-1001',
    action: 'Suspended administrator',
    module: 'admin_users',
    target: 'Ahmed Farooq',
    subjectId: 'ADM-1006',
    severity: 'Critical',
    ip: '39.45.12.8',
    timestamp: daysAgo(9),
  },
  {
    id: 'AUD-8006',
    actorId: 'ADM-1001',
    action: 'Force-logged out administrator',
    module: 'admin_users',
    target: 'Ahmed Farooq · 2 sessions',
    subjectId: 'ADM-1006',
    severity: 'High',
    ip: '39.45.12.8',
    timestamp: daysAgo(9),
  },
  {
    id: 'AUD-8005',
    actorId: 'ADM-1009',
    action: 'Unpublished content page',
    module: 'content',
    target: 'Refund policy (draft)',
    severity: 'Low',
    ip: '39.45.88.3',
    timestamp: daysAgo(11),
  },
  {
    id: 'AUD-8004',
    actorId: 'ADM-1001',
    action: 'Granted temporary access',
    module: 'admin_users',
    target: 'Mehwish Raza · 14 days',
    subjectId: 'ADM-1011',
    severity: 'High',
    ip: '39.45.12.8',
    timestamp: daysAgo(16),
  },
  {
    id: 'AUD-8003',
    actorId: 'ADM-1001',
    action: 'Granted temporary access',
    module: 'admin_users',
    target: 'Daniyal Qureshi · 30 days',
    subjectId: 'ADM-1004',
    severity: 'High',
    ip: '39.45.12.8',
    timestamp: daysAgo(25),
  },
  {
    id: 'AUD-8002',
    actorId: 'ADM-1013',
    action: 'Cancelled booking',
    module: 'bookings',
    target: 'BK-19877 · overbooked stay',
    severity: 'Medium',
    ip: '182.191.7.40',
    timestamp: daysAgo(30),
  },
  {
    id: 'AUD-8001',
    actorId: 'ADM-1001',
    action: 'Deactivated administrator',
    module: 'admin_users',
    target: 'Bilal Anwar',
    subjectId: 'ADM-1010',
    severity: 'Critical',
    ip: '39.45.12.8',
    timestamp: daysAgo(60),
  },
];

// ----------------------------------------------------------------------
// PREVIOUS PERIOD
// ----------------------------------------------------------------------
// The same counters 30 days ago, so the KPI cards can show a real change.
// Administrators went 12 -> 14, which matches the +16.7% on the
// dashboard's Admin Users KPI.
// ----------------------------------------------------------------------

export const ADMINS_PREVIOUS_PERIOD = {
  administrators: 12,
  onlineNow: 6,
  activeSessions: 7,
  pendingApprovals: 3,
  temporaryAccess: 1,
  eventsLastHour: 8,
};

// ----------------------------------------------------------------------
// IN-MEMORY STORE
// ----------------------------------------------------------------------
// Lets the list page, detail page and dashboard see the same edits during
// a session. Swap these functions for the admin-users API when it exists.
// ----------------------------------------------------------------------

let adminsStore = ADMIN_USERS_DUMMY_DATA;
let rolesStore = ROLES_DUMMY_DATA;
let approvalsStore = APPROVAL_REQUESTS;
let activityStore = ADMIN_ACTIVITY;
let auditStore = ADMIN_AUDIT_TRAIL;

const MAX_FEED_LENGTH = 200;

let sequence = 0;
const nextId = (prefix) => {
  sequence += 1;
  return `${prefix}-${Date.now()}-${sequence}`;
};

export const getAdmins = () => adminsStore;

export const saveAdmins = (next) => {
  adminsStore = next;
};

export const getAdminById = (id) => adminsStore.find((admin) => admin.id === id);

export const updateAdmin = (id, patch) => {
  adminsStore = adminsStore.map((admin) => (admin.id === id ? { ...admin, ...patch } : admin));
  return getAdminById(id);
};

export const getRoles = () => rolesStore;

export const saveRoles = (next) => {
  rolesStore = next;
};

export const getRoleById = (id) => rolesStore.find((role) => role.id === id);

export const getApprovals = () => approvalsStore;

export const saveApprovals = (next) => {
  approvalsStore = next;
};

export const getActivity = () => activityStore;

export const pushActivity = (event) => {
  activityStore = [event, ...activityStore].slice(0, MAX_FEED_LENGTH);
};

export const getAuditTrail = () => auditStore;

// Readable, never-reused ids (requests are never deleted)
export const submitApproval = ({ maker, type, target, reason, amount, effect }) => {
  const request = {
    id: `APR-${3100 + approvalsStore.length + 1}`,
    type,
    makerId: maker?.id,
    amount,
    target,
    reason,
    effect,
    status: 'Pending',
    createdAt: new Date().toISOString(),
  };

  approvalsStore = [request, ...approvalsStore];

  // eslint-disable-next-line no-use-before-define
  recordAdminAction({ actor: maker, action: `Submitted ${type.toLowerCase()} for approval`, module: 'admin_users', target, subjectId: effect?.adminId, severity: 'High' });

  return request;
};

export const getCurrentAdmin = (email) => adminsStore.find((admin) => admin.email === email) ?? getAdminById(CURRENT_ADMIN_ID);

// Every privileged change made in the UI goes through here, so it lands in
// both the audit trail and the live activity feed.
export const recordAdminAction = ({ actor, action, module, target, severity = 'Medium', subjectId, activityType = 'action' }) => {
  const timestamp = new Date().toISOString();

  auditStore = [
    {
      id: nextId('AUD'),
      actorId: actor?.id,
      action,
      module,
      target,
      subjectId,
      severity,
      ip: actor?.sessions?.[0]?.ip ?? '—',
      timestamp,
    },
    ...auditStore,
  ];

  pushActivity({
    id: nextId('ACT'),
    adminId: actor?.id,
    type: activityType,
    message: `${action} — ${target}`,
    timestamp,
  });
};
