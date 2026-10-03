// ----------------------------------------------------------------------
// Mock funds — group savings goals, each with an ongoing contribution
// ledger and any formal "Fund Request" asks. `auditLog` is derived from
// each record's own contributions/requests/status timestamps (see
// buildAuditLog below) instead of being hand-written, so the activity
// timeline always lines up with what actually happened on the fund.
// ----------------------------------------------------------------------

function contribution({ userId, name, amount, timestamp }) {
  return { userId, name, avatarUrl: '', amount, timestamp };
}

function fundRequest({ id, requestedByUserId, requestedByName, reason, amountRequested, description, status, requestedAt, fulfilledAt = null, expiredAt = null }) {
  return { id, requestedByUserId, requestedByName, reason, amountRequested, description, status, requestedAt, fulfilledAt, expiredAt };
}

function member({ userId, name, role, totalContributed }) {
  return { userId, name, avatarUrl: '', role, totalContributed };
}

// Deterministic pseudo-random number in [0, max) seeded off a string, so
// `activeBalance` stays stable across reloads instead of reshuffling
// every time the mock module is re-evaluated.
function seededRandomBelow(seed, max) {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  const normalized = (Math.abs(Math.sin(hash)) * 10000) % 1;
  return Math.floor(normalized * max);
}

// ----------------------------------------------------------------------

const RAW_FUNDS = [
  {
    id: 'FUND-7a21b3',
    name: 'Ibiza Fund',
    groupId: 'GRP-003',
    groupName: 'Trip to Spain 2026',
    linkedCardId: 'VCARD-3d88b2',
    goalAmount: 2000,
    createdByName: 'Fatima Noor',
    status: 'Active',
    contributions: [
      contribution({ userId: 'USR-003', name: 'Fatima Noor', amount: 300, timestamp: '2026-05-01T10:00:00Z' }),
      contribution({ userId: 'USR-001', name: 'James Malik', amount: 300, timestamp: '2026-05-10T09:00:00Z' }),
      contribution({ userId: 'USR-002', name: 'Hassan Raza', amount: 200, timestamp: '2026-05-20T09:00:00Z' }),
      contribution({ userId: 'USR-004', name: 'Ahmed Khan', amount: 200, timestamp: '2026-06-01T09:00:00Z' }),
      contribution({ userId: 'USR-005', name: 'Sana Malik', amount: 250, timestamp: '2026-06-10T09:00:00Z' }),
      contribution({ userId: 'USR-006', name: 'Zeeshan Ali', amount: 150, timestamp: '2026-06-20T09:00:00Z' }),
    ],
    fundRequests: [
      fundRequest({
        id: 'REQ-991a',
        requestedByUserId: 'USR-003',
        requestedByName: 'Fatima Noor',
        reason: 'Deposit for the villa',
        amountRequested: 320,
        description: 'Need this by end of week to secure booking',
        status: 'Fulfilled',
        requestedAt: '2026-05-05T09:00:00Z',
        fulfilledAt: '2026-05-08T14:00:00Z',
      }),
      fundRequest({
        id: 'REQ-3c2f',
        requestedByUserId: 'USR-001',
        requestedByName: 'James Malik',
        reason: 'Flight top-up',
        amountRequested: 150,
        description: 'Flight prices are rising, top up soon',
        status: 'Sent',
        requestedAt: '2026-06-25T09:00:00Z',
      }),
    ],
    members: [
      member({ userId: 'USR-003', name: 'Fatima Noor', role: 'Admin', totalContributed: 300 }),
      member({ userId: 'USR-001', name: 'James Malik', role: 'Member', totalContributed: 300 }),
      member({ userId: 'USR-002', name: 'Hassan Raza', role: 'Member', totalContributed: 200 }),
      member({ userId: 'USR-004', name: 'Ahmed Khan', role: 'Member', totalContributed: 200 }),
      member({ userId: 'USR-005', name: 'Sana Malik', role: 'Member', totalContributed: 250 }),
      member({ userId: 'USR-006', name: 'Zeeshan Ali', role: 'Member', totalContributed: 150 }),
    ],
    createdAt: '2026-05-01T09:00:00Z',
  },
  {
    id: 'FUND-3d9f21',
    name: 'Villa Deposit Fund',
    groupId: 'GRP-003',
    groupName: 'Trip to Spain 2026',
    linkedCardId: 'VCARD-57bf14',
    goalAmount: 800,
    createdByName: 'Ahmed Khan',
    status: 'Active',
    contributions: [
      contribution({ userId: 'USR-004', name: 'Ahmed Khan', amount: 300, timestamp: '2026-05-01T09:00:00Z' }),
      contribution({ userId: 'USR-006', name: 'Zeeshan Ali', amount: 200, timestamp: '2026-05-20T09:00:00Z' }),
      contribution({ userId: 'USR-003', name: 'Fatima Noor', amount: 200, timestamp: '2026-06-01T09:00:00Z' }),
    ],
    fundRequests: [
      fundRequest({
        id: 'REQ-6612',
        requestedByUserId: 'USR-004',
        requestedByName: 'Ahmed Khan',
        reason: 'Villa deposit shortfall',
        amountRequested: 100,
        description: 'Villa owner wants deposit confirmed this week',
        status: 'Sent',
        requestedAt: '2026-06-15T09:00:00Z',
      }),
    ],
    members: [
      member({ userId: 'USR-004', name: 'Ahmed Khan', role: 'Member', totalContributed: 300 }),
      member({ userId: 'USR-006', name: 'Zeeshan Ali', role: 'Member', totalContributed: 200 }),
      member({ userId: 'USR-003', name: 'Fatima Noor', role: 'Admin', totalContributed: 200 }),
    ],
    createdAt: '2026-05-01T08:00:00Z',
  },
  {
    id: 'FUND-c81e04',
    name: 'Diaz Fund',
    groupId: 'GRP-001',
    groupName: 'Home & Family Expenses',
    linkedCardId: 'VCARD-e39d70',
    goalAmount: 1200,
    createdByName: 'James Malik',
    status: 'Completed',
    contributions: [
      contribution({ userId: 'USR-001', name: 'James Malik', amount: 300, timestamp: '2025-12-01T09:00:00Z' }),
      contribution({ userId: 'USR-002', name: 'Hassan Raza', amount: 300, timestamp: '2025-12-20T09:00:00Z' }),
      contribution({ userId: 'USR-003', name: 'Fatima Noor', amount: 250, timestamp: '2026-01-05T09:00:00Z' }),
      contribution({ userId: 'USR-004', name: 'Ahmed Khan', amount: 200, timestamp: '2026-01-20T09:00:00Z' }),
      contribution({ userId: 'USR-005', name: 'Sana Malik', amount: 150, timestamp: '2026-02-05T09:00:00Z' }),
    ],
    fundRequests: [],
    members: [
      member({ userId: 'USR-001', name: 'James Malik', role: 'Admin', totalContributed: 300 }),
      member({ userId: 'USR-002', name: 'Hassan Raza', role: 'Member', totalContributed: 300 }),
      member({ userId: 'USR-003', name: 'Fatima Noor', role: 'Member', totalContributed: 250 }),
      member({ userId: 'USR-004', name: 'Ahmed Khan', role: 'Member', totalContributed: 200 }),
      member({ userId: 'USR-005', name: 'Sana Malik', role: 'Member', totalContributed: 150 }),
    ],
    createdAt: '2025-12-01T08:00:00Z',
    completedAt: '2026-02-20T10:00:00Z',
  },
  {
    id: 'FUND-91ab2c',
    name: 'Wedding Fund',
    groupId: 'GRP-008',
    groupName: 'Wedding Planning Committee',
    linkedCardId: 'VCARD-9be231',
    goalAmount: 3000,
    createdByName: 'Bilal Chaudhry',
    status: 'Active',
    contributions: [
      contribution({ userId: 'USR-008', name: 'Bilal Chaudhry', amount: 200, timestamp: '2026-03-10T09:00:00Z' }),
      contribution({ userId: 'USR-001', name: 'James Malik', amount: 200, timestamp: '2026-03-25T09:00:00Z' }),
      contribution({ userId: 'USR-002', name: 'Hassan Raza', amount: 150, timestamp: '2026-04-10T09:00:00Z' }),
      contribution({ userId: 'USR-003', name: 'Fatima Noor', amount: 150, timestamp: '2026-05-01T09:00:00Z' }),
      contribution({ userId: 'USR-005', name: 'Sana Malik', amount: 100, timestamp: '2026-06-01T09:00:00Z' }),
    ],
    fundRequests: [
      fundRequest({
        id: 'REQ-2201',
        requestedByUserId: 'USR-008',
        requestedByName: 'Bilal Chaudhry',
        reason: 'Venue booking fee',
        amountRequested: 500,
        description: 'Venue needs booking fee confirmed this month',
        status: 'Fulfilled',
        requestedAt: '2026-04-01T09:00:00Z',
        fulfilledAt: '2026-04-10T09:00:00Z',
      }),
      fundRequest({
        id: 'REQ-2245',
        requestedByUserId: 'USR-008',
        requestedByName: 'Bilal Chaudhry',
        reason: 'Catering deposit',
        amountRequested: 400,
        description: 'Caterer requires a deposit to confirm the date',
        status: 'Expired',
        requestedAt: '2026-05-15T09:00:00Z',
        expiredAt: '2026-05-29T09:00:00Z',
      }),
    ],
    members: [
      member({ userId: 'USR-008', name: 'Bilal Chaudhry', role: 'Admin', totalContributed: 200 }),
      member({ userId: 'USR-001', name: 'James Malik', role: 'Member', totalContributed: 200 }),
      member({ userId: 'USR-002', name: 'Hassan Raza', role: 'Member', totalContributed: 150 }),
      member({ userId: 'USR-003', name: 'Fatima Noor', role: 'Member', totalContributed: 150 }),
      member({ userId: 'USR-005', name: 'Sana Malik', role: 'Member', totalContributed: 100 }),
    ],
    createdAt: '2026-03-10T08:00:00Z',
  },
  {
    id: 'FUND-58fd12',
    name: 'House Deposit',
    groupId: 'GRP-002',
    groupName: 'Flatmates - Baker Street',
    linkedCardId: 'VCARD-a207fd',
    goalAmount: 5000,
    createdByName: 'Hassan Raza',
    status: 'Active',
    contributions: [
      contribution({ userId: 'USR-002', name: 'Hassan Raza', amount: 400, timestamp: '2026-04-14T09:00:00Z' }),
      contribution({ userId: 'USR-012', name: 'Kamran Sheikh', amount: 350, timestamp: '2026-05-01T09:00:00Z' }),
      contribution({ userId: 'USR-011', name: 'Noor Fatima', amount: 300, timestamp: '2026-06-01T09:00:00Z' }),
      contribution({ userId: 'USR-002', name: 'Hassan Raza', amount: 200, timestamp: '2026-06-20T09:00:00Z' }),
    ],
    fundRequests: [],
    members: [
      member({ userId: 'USR-002', name: 'Hassan Raza', role: 'Admin', totalContributed: 600 }),
      member({ userId: 'USR-012', name: 'Kamran Sheikh', role: 'Member', totalContributed: 350 }),
      member({ userId: 'USR-011', name: 'Noor Fatima', role: 'Member', totalContributed: 300 }),
    ],
    createdAt: '2026-04-14T08:00:00Z',
  },
  {
    id: 'FUND-a02cd9',
    name: 'Football Kit Fund',
    groupId: 'GRP-006',
    groupName: 'Football Fridays',
    linkedCardId: 'VCARD-6a19e3',
    goalAmount: 500,
    createdByName: 'Zeeshan Ali',
    status: 'Completed',
    contributions: [
      contribution({ userId: 'USR-006', name: 'Zeeshan Ali', amount: 150, timestamp: '2026-04-10T09:00:00Z' }),
      contribution({ userId: 'USR-008', name: 'Bilal Chaudhry', amount: 150, timestamp: '2026-04-20T09:00:00Z' }),
      contribution({ userId: 'USR-009', name: 'Mariam Yousaf', amount: 100, timestamp: '2026-05-01T09:00:00Z' }),
      contribution({ userId: 'USR-010', name: 'Usman Tariq', amount: 100, timestamp: '2026-05-10T09:00:00Z' }),
    ],
    fundRequests: [],
    members: [
      member({ userId: 'USR-006', name: 'Zeeshan Ali', role: 'Admin', totalContributed: 150 }),
      member({ userId: 'USR-008', name: 'Bilal Chaudhry', role: 'Member', totalContributed: 150 }),
      member({ userId: 'USR-009', name: 'Mariam Yousaf', role: 'Member', totalContributed: 100 }),
      member({ userId: 'USR-010', name: 'Usman Tariq', role: 'Member', totalContributed: 100 }),
    ],
    createdAt: '2026-04-10T08:00:00Z',
    completedAt: '2026-05-10T10:00:00Z',
  },
  {
    id: 'FUND-77be3a',
    name: 'Founders Tools Fund',
    groupId: 'GRP-010',
    groupName: 'Startup Founders Pool',
    linkedCardId: 'VCARD-f428ab',
    goalAmount: 2500,
    createdByName: 'Usman Tariq',
    status: 'Active',
    contributions: [
      contribution({ userId: 'USR-010', name: 'Usman Tariq', amount: 500, timestamp: '2026-02-18T09:00:00Z' }),
      contribution({ userId: 'USR-011', name: 'Noor Fatima', amount: 500, timestamp: '2026-03-01T09:00:00Z' }),
      contribution({ userId: 'USR-012', name: 'Kamran Sheikh', amount: 300, timestamp: '2026-03-15T09:00:00Z' }),
    ],
    fundRequests: [
      fundRequest({
        id: 'REQ-3341',
        requestedByUserId: 'USR-010',
        requestedByName: 'Usman Tariq',
        reason: 'WeWork desk renewal',
        amountRequested: 600,
        description: 'Monthly co-working renewal due soon',
        status: 'Fulfilled',
        requestedAt: '2026-03-01T09:00:00Z',
        fulfilledAt: '2026-03-05T09:00:00Z',
      }),
      fundRequest({
        id: 'REQ-3355',
        requestedByUserId: 'USR-011',
        requestedByName: 'Noor Fatima',
        reason: 'Design software licences',
        amountRequested: 210,
        description: 'Annual licence renewal for the design team',
        status: 'Fulfilled',
        requestedAt: '2026-04-05T09:00:00Z',
        fulfilledAt: '2026-04-10T13:00:00Z',
      }),
      fundRequest({
        id: 'REQ-3372',
        requestedByUserId: 'USR-012',
        requestedByName: 'Kamran Sheikh',
        reason: 'Conference tickets',
        amountRequested: 300,
        description: 'Early-bird pricing ends this week',
        status: 'Expired',
        requestedAt: '2026-05-01T09:00:00Z',
        expiredAt: '2026-05-15T09:00:00Z',
      }),
    ],
    members: [
      member({ userId: 'USR-010', name: 'Usman Tariq', role: 'Admin', totalContributed: 500 }),
      member({ userId: 'USR-011', name: 'Noor Fatima', role: 'Member', totalContributed: 500 }),
      member({ userId: 'USR-012', name: 'Kamran Sheikh', role: 'Member', totalContributed: 300 }),
    ],
    createdAt: '2026-02-18T08:00:00Z',
  },
  {
    id: 'FUND-19dc4f',
    name: 'Gym Equipment Fund',
    groupId: 'GRP-009',
    groupName: 'Gym Buddies',
    linkedCardId: 'VCARD-71cd9a',
    goalAmount: 600,
    createdByName: 'Mariam Yousaf',
    status: 'Active',
    contributions: [
      contribution({ userId: 'USR-009', name: 'Mariam Yousaf', amount: 100, timestamp: '2026-06-01T09:00:00Z' }),
      contribution({ userId: 'USR-010', name: 'Usman Tariq', amount: 80, timestamp: '2026-06-15T09:00:00Z' }),
      contribution({ userId: 'USR-011', name: 'Noor Fatima', amount: 60, timestamp: '2026-07-01T09:00:00Z' }),
    ],
    fundRequests: [],
    members: [
      member({ userId: 'USR-009', name: 'Mariam Yousaf', role: 'Admin', totalContributed: 100 }),
      member({ userId: 'USR-010', name: 'Usman Tariq', role: 'Member', totalContributed: 80 }),
      member({ userId: 'USR-011', name: 'Noor Fatima', role: 'Member', totalContributed: 60 }),
    ],
    createdAt: '2026-06-01T08:00:00Z',
  },
  {
    id: 'FUND-e2091a',
    name: 'Book Club Retreat Fund',
    groupId: 'GRP-005',
    groupName: 'Book Club Fund',
    linkedCardId: 'VCARD-4ef902',
    goalAmount: 400,
    createdByName: 'Sana Malik',
    status: 'Active',
    contributions: [
      contribution({ userId: 'USR-005', name: 'Sana Malik', amount: 45, timestamp: '2026-07-06T08:00:00Z' }),
      contribution({ userId: 'USR-007', name: 'Ayesha Siddiqui', amount: 45, timestamp: '2026-07-06T09:00:00Z' }),
    ],
    fundRequests: [],
    members: [
      member({ userId: 'USR-005', name: 'Sana Malik', role: 'Admin', totalContributed: 45 }),
      member({ userId: 'USR-007', name: 'Ayesha Siddiqui', role: 'Member', totalContributed: 45 }),
    ],
    createdAt: '2026-07-06T07:00:00Z',
  },
  {
    id: 'FUND-bb420f',
    name: 'Office Party Fund',
    groupId: 'GRP-004',
    groupName: 'Office Lunch Club',
    linkedCardId: 'VCARD-2c81af',
    goalAmount: 300,
    createdByName: 'Ahmed Khan',
    status: 'Completed',
    contributions: [
      contribution({ userId: 'USR-011', name: 'Noor Fatima', amount: 80, timestamp: '2026-01-10T09:00:00Z' }),
      contribution({ userId: 'USR-012', name: 'Kamran Sheikh', amount: 80, timestamp: '2026-02-01T09:00:00Z' }),
      contribution({ userId: 'USR-007', name: 'Ayesha Siddiqui', amount: 70, timestamp: '2026-02-15T09:00:00Z' }),
      contribution({ userId: 'USR-004', name: 'Ahmed Khan', amount: 70, timestamp: '2026-02-20T09:00:00Z' }),
    ],
    fundRequests: [],
    members: [
      member({ userId: 'USR-004', name: 'Ahmed Khan', role: 'Admin', totalContributed: 70 }),
      member({ userId: 'USR-011', name: 'Noor Fatima', role: 'Member', totalContributed: 80 }),
      member({ userId: 'USR-012', name: 'Kamran Sheikh', role: 'Member', totalContributed: 80 }),
      member({ userId: 'USR-007', name: 'Ayesha Siddiqui', role: 'Member', totalContributed: 70 }),
    ],
    createdAt: '2026-01-10T08:00:00Z',
    completedAt: '2026-03-01T10:00:00Z',
  },
  {
    id: 'FUND-2f88ac',
    name: 'Elm Ave Renovation Fund',
    groupId: 'GRP-007',
    groupName: 'Roommates - Elm Ave',
    linkedCardId: 'VCARD-0dc57b',
    goalAmount: 1500,
    createdByName: 'Ayesha Siddiqui',
    status: 'Active',
    contributions: [contribution({ userId: 'USR-007', name: 'Ayesha Siddiqui', amount: 100, timestamp: '2026-07-05T09:00:00Z' })],
    fundRequests: [],
    members: [
      member({ userId: 'USR-007', name: 'Ayesha Siddiqui', role: 'Admin', totalContributed: 100 }),
      member({ userId: 'USR-001', name: 'James Malik', role: 'Member', totalContributed: 0 }),
    ],
    createdAt: '2026-07-05T08:00:00Z',
  },
  {
    id: 'FUND-d10937',
    name: 'Ski Trip Fund',
    groupId: 'GRP-003',
    groupName: 'Trip to Spain 2026',
    linkedCardId: null,
    goalAmount: 1800,
    createdByName: 'Ahmed Khan',
    status: 'Active',
    contributions: [
      contribution({ userId: 'USR-001', name: 'James Malik', amount: 180, timestamp: '2026-07-05T10:00:00Z' }),
      contribution({ userId: 'USR-002', name: 'Hassan Raza', amount: 180, timestamp: '2026-07-05T11:00:00Z' }),
      contribution({ userId: 'USR-003', name: 'Fatima Noor', amount: 180, timestamp: '2026-07-05T12:00:00Z' }),
      contribution({ userId: 'USR-005', name: 'Sana Malik', amount: 180, timestamp: '2026-07-06T09:00:00Z' }),
      contribution({ userId: 'USR-006', name: 'Zeeshan Ali', amount: 180, timestamp: '2026-07-06T10:00:00Z' }),
    ],
    fundRequests: [
      fundRequest({
        id: 'REQ-4102',
        requestedByUserId: 'USR-004',
        requestedByName: 'Ahmed Khan',
        reason: 'Ski hire deposit',
        amountRequested: 250,
        description: 'Resort needs deposit confirmed within 10 days',
        status: 'Sent',
        requestedAt: '2026-07-06T09:00:00Z',
      }),
    ],
    members: [
      member({ userId: 'USR-004', name: 'Ahmed Khan', role: 'Admin', totalContributed: 0 }),
      member({ userId: 'USR-001', name: 'James Malik', role: 'Member', totalContributed: 180 }),
      member({ userId: 'USR-002', name: 'Hassan Raza', role: 'Member', totalContributed: 180 }),
      member({ userId: 'USR-003', name: 'Fatima Noor', role: 'Member', totalContributed: 180 }),
      member({ userId: 'USR-005', name: 'Sana Malik', role: 'Member', totalContributed: 180 }),
      member({ userId: 'USR-006', name: 'Zeeshan Ali', role: 'Member', totalContributed: 180 }),
    ],
    createdAt: '2026-07-05T09:00:00Z',
  },
  {
    id: 'FUND-04ab7e',
    name: 'Birthday Surprise Fund',
    groupId: 'GRP-001',
    groupName: 'Home & Family Expenses',
    linkedCardId: null,
    goalAmount: 200,
    createdByName: 'Fatima Noor',
    status: 'Active',
    contributions: [
      contribution({ userId: 'USR-003', name: 'Fatima Noor', amount: 60, timestamp: '2026-06-27T09:00:00Z' }),
      contribution({ userId: 'USR-002', name: 'Hassan Raza', amount: 60, timestamp: '2026-06-27T12:00:00Z' }),
      contribution({ userId: 'USR-005', name: 'Sana Malik', amount: 40, timestamp: '2026-06-28T09:00:00Z' }),
    ],
    fundRequests: [],
    members: [
      member({ userId: 'USR-001', name: 'James Malik', role: 'Admin', totalContributed: 0 }),
      member({ userId: 'USR-003', name: 'Fatima Noor', role: 'Member', totalContributed: 60 }),
      member({ userId: 'USR-002', name: 'Hassan Raza', role: 'Member', totalContributed: 60 }),
      member({ userId: 'USR-005', name: 'Sana Malik', role: 'Member', totalContributed: 40 }),
    ],
    createdAt: '2026-06-27T08:00:00Z',
  },
  {
    id: 'FUND-9931cd',
    name: 'New Car Fund',
    groupId: 'GRP-010',
    groupName: 'Startup Founders Pool',
    linkedCardId: null,
    goalAmount: 4000,
    createdByName: 'Usman Tariq',
    status: 'Cancelled',
    contributions: [
      contribution({ userId: 'USR-010', name: 'Usman Tariq', amount: 200, timestamp: '2026-04-01T09:00:00Z' }),
      contribution({ userId: 'USR-011', name: 'Noor Fatima', amount: 100, timestamp: '2026-04-10T09:00:00Z' }),
    ],
    fundRequests: [],
    members: [
      member({ userId: 'USR-010', name: 'Usman Tariq', role: 'Admin', totalContributed: 200 }),
      member({ userId: 'USR-011', name: 'Noor Fatima', role: 'Member', totalContributed: 100 }),
    ],
    createdAt: '2026-04-01T08:00:00Z',
    cancelledAt: '2026-04-25T10:00:00Z',
    cancelledBy: 'Usman Tariq',
  },
  {
    id: 'FUND-6612ef',
    name: 'Charity Drive Fund',
    groupId: 'GRP-004',
    groupName: 'Office Lunch Club',
    linkedCardId: null,
    goalAmount: 350,
    createdByName: 'Ahmed Khan',
    status: 'Active',
    contributions: [
      contribution({ userId: 'USR-004', name: 'Ahmed Khan', amount: 50, timestamp: '2026-06-10T09:00:00Z' }),
      contribution({ userId: 'USR-011', name: 'Noor Fatima', amount: 50, timestamp: '2026-06-15T09:00:00Z' }),
      contribution({ userId: 'USR-012', name: 'Kamran Sheikh', amount: 50, timestamp: '2026-06-20T09:00:00Z' }),
    ],
    fundRequests: [
      fundRequest({
        id: 'REQ-5591',
        requestedByUserId: 'USR-004',
        requestedByName: 'Ahmed Khan',
        reason: 'Charity match deadline',
        amountRequested: 150,
        description: 'Employer match window closes end of month',
        status: 'Expired',
        requestedAt: '2026-06-01T09:00:00Z',
        expiredAt: '2026-06-15T09:00:00Z',
      }),
    ],
    members: [
      member({ userId: 'USR-004', name: 'Ahmed Khan', role: 'Admin', totalContributed: 50 }),
      member({ userId: 'USR-011', name: 'Noor Fatima', role: 'Member', totalContributed: 50 }),
      member({ userId: 'USR-012', name: 'Kamran Sheikh', role: 'Member', totalContributed: 50 }),
    ],
    createdAt: '2026-06-10T08:00:00Z',
  },
  {
    id: 'FUND-3390bd',
    name: 'Emergency Repairs Fund',
    groupId: 'GRP-002',
    groupName: 'Flatmates - Baker Street',
    linkedCardId: null,
    goalAmount: 700,
    createdByName: 'Hassan Raza',
    status: 'Active',
    contributions: [
      contribution({ userId: 'USR-002', name: 'Hassan Raza', amount: 150, timestamp: '2026-06-05T09:00:00Z' }),
      contribution({ userId: 'USR-012', name: 'Kamran Sheikh', amount: 100, timestamp: '2026-06-20T09:00:00Z' }),
    ],
    fundRequests: [],
    members: [
      member({ userId: 'USR-002', name: 'Hassan Raza', role: 'Admin', totalContributed: 150 }),
      member({ userId: 'USR-012', name: 'Kamran Sheikh', role: 'Member', totalContributed: 100 }),
    ],
    createdAt: '2026-06-05T08:00:00Z',
  },
  {
    id: 'FUND-8871ca',
    name: 'Weekend Getaway Fund',
    groupId: 'GRP-009',
    groupName: 'Gym Buddies',
    linkedCardId: null,
    goalAmount: 900,
    createdByName: 'Mariam Yousaf',
    status: 'Active',
    contributions: [
      contribution({ userId: 'USR-009', name: 'Mariam Yousaf', amount: 120, timestamp: '2026-05-30T13:00:00Z' }),
      contribution({ userId: 'USR-010', name: 'Usman Tariq', amount: 120, timestamp: '2026-06-10T09:00:00Z' }),
      contribution({ userId: 'USR-011', name: 'Noor Fatima', amount: 90, timestamp: '2026-06-25T09:00:00Z' }),
    ],
    fundRequests: [],
    members: [
      member({ userId: 'USR-009', name: 'Mariam Yousaf', role: 'Admin', totalContributed: 120 }),
      member({ userId: 'USR-010', name: 'Usman Tariq', role: 'Member', totalContributed: 120 }),
      member({ userId: 'USR-011', name: 'Noor Fatima', role: 'Member', totalContributed: 90 }),
    ],
    createdAt: '2026-05-30T12:00:00Z',
  },
  {
    id: 'FUND-f004ab',
    name: 'Leaving Gift Fund',
    groupId: 'GRP-006',
    groupName: 'Football Fridays',
    linkedCardId: null,
    goalAmount: 250,
    createdByName: 'Zeeshan Ali',
    status: 'Completed',
    contributions: [
      contribution({ userId: 'USR-006', name: 'Zeeshan Ali', amount: 90, timestamp: '2026-03-01T09:00:00Z' }),
      contribution({ userId: 'USR-008', name: 'Bilal Chaudhry', amount: 80, timestamp: '2026-03-05T09:00:00Z' }),
      contribution({ userId: 'USR-009', name: 'Mariam Yousaf', amount: 80, timestamp: '2026-03-10T09:00:00Z' }),
    ],
    fundRequests: [],
    members: [
      member({ userId: 'USR-006', name: 'Zeeshan Ali', role: 'Admin', totalContributed: 90 }),
      member({ userId: 'USR-008', name: 'Bilal Chaudhry', role: 'Member', totalContributed: 80 }),
      member({ userId: 'USR-009', name: 'Mariam Yousaf', role: 'Member', totalContributed: 80 }),
    ],
    createdAt: '2026-03-01T08:00:00Z',
    completedAt: '2026-03-12T10:00:00Z',
  },
];

// ----------------------------------------------------------------------

function buildAuditLog(fund) {
  const events = [{ action: `Fund created by ${fund.createdByName}`, actor: fund.createdByName, timestamp: fund.createdAt }];

  fund.contributions.forEach((entry) => {
    events.push({ action: `${entry.name} contributed £${entry.amount.toLocaleString()}`, actor: entry.name, timestamp: entry.timestamp });
  });

  fund.fundRequests.forEach((request) => {
    events.push({
      action: `${request.requestedByName} requested £${request.amountRequested.toLocaleString()} for "${request.reason}"`,
      actor: request.requestedByName,
      timestamp: request.requestedAt,
    });

    if (request.status === 'Fulfilled' && request.fulfilledAt) {
      events.push({ action: `Request fulfilled: "${request.reason}"`, actor: 'System', timestamp: request.fulfilledAt });
    }

    if (request.status === 'Expired' && request.expiredAt) {
      events.push({ action: `Request expired: "${request.reason}"`, actor: 'System', timestamp: request.expiredAt });
    }
  });

  events.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

  if (fund.status === 'Completed' && fund.completedAt) {
    events.push({ action: 'Goal reached — Fund marked Completed', actor: 'System', timestamp: fund.completedAt });
  }

  if (fund.status === 'Cancelled' && fund.cancelledAt) {
    events.push({ action: `Fund cancelled by ${fund.cancelledBy || 'Admin'}`, actor: fund.cancelledBy || 'Admin', timestamp: fund.cancelledAt });
  }

  return events;
}

// ----------------------------------------------------------------------

export const MOCK_FUNDS = RAW_FUNDS.map((fund) => ({
  ...fund,
  // Fund Mode = an ongoing shared savings goal with follow-up Fund
  // Requests; Instant Mode = a single one-off collection with none. See
  // the SRS glossary's "Request" (Instant Mode) vs "Fund" (Fund Mode).
  mode: fund.fundRequests.length > 0 ? 'Fund' : 'Instant',
  currentAmount: fund.contributions.reduce((sum, entry) => sum + entry.amount, 0),
  // Mock-only: what's currently available on the linked card right now,
  // distinct from lifetime `currentAmount` contributed — always below
  // the goal.
  activeBalance: seededRandomBelow(fund.id, fund.goalAmount),
  auditLog: buildAuditLog(fund),
}));
