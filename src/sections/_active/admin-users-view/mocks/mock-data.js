// ----------------------------------------------------------------------
// Mock admin/internal users — the people who operate this dashboard
// (as opposed to platform customers, who live in User Management).
// ----------------------------------------------------------------------

export const ADMIN_USERS_DUMMY_DATA = [
  {
    id: 'ADM-1001',
    name: 'Sarah Whitfield',
    email: 'sarah.whitfield@company.com',
    role: 'Super Admin',
    status: 'Active',
    permissions: [
      'Dashboard', 'User Management', 'Groups Management', 'Transactions', 'Virtual Cards',
      'Funds', 'Disputes & Fraud', 'Payment Failures & Refunds', 'Compliance & Risk',
      'Notifications', 'Audit Log', 'Admin Users', 'Fees & Revenue', 'Content',
    ],
    lastLogin: '2026-07-09T08:12:00Z',
    createdAt: '2025-01-10T09:00:00Z',
  },
  {
    id: 'ADM-1002',
    name: 'Layla Ahmed',
    email: 'layla.ahmed@company.com',
    role: 'Compliance Officer',
    status: 'Active',
    permissions: ['Compliance & Risk', 'Disputes & Fraud', 'Audit Log', 'User Management'],
    lastLogin: '2026-07-09T07:40:00Z',
    createdAt: '2025-03-02T09:00:00Z',
  },
  {
    id: 'ADM-1003',
    name: 'Omar Siddiqui',
    email: 'omar.siddiqui@company.com',
    role: 'Finance / Reconciliation',
    status: 'Active',
    permissions: ['Funds', 'Transactions', 'Virtual Cards', 'Payment Failures & Refunds', 'Fees & Revenue'],
    lastLogin: '2026-07-08T18:20:00Z',
    createdAt: '2025-04-18T09:00:00Z',
  },
  {
    id: 'ADM-1004',
    name: 'Priya Chandra',
    email: 'priya.chandra@company.com',
    role: 'Support Agent',
    status: 'Active',
    permissions: ['User Management', 'Groups Management', 'Transactions'],
    lastLogin: '2026-07-07T13:05:00Z',
    createdAt: '2025-06-25T09:00:00Z',
  },
  {
    id: 'ADM-1005',
    name: 'Ahmed Farooq',
    email: 'ahmed.farooq@company.com',
    role: 'Support Agent',
    status: 'Suspended',
    permissions: ['User Management'],
    lastLogin: '2026-05-14T11:00:00Z',
    createdAt: '2025-08-01T09:00:00Z',
  },
  {
    id: 'ADM-1006',
    name: 'Bilal Anwar',
    email: 'bilal.anwar@company.com',
    role: 'Compliance Officer',
    status: 'Inactive',
    permissions: ['Compliance & Risk'],
    lastLogin: null,
    createdAt: '2026-02-11T09:00:00Z',
  },
];