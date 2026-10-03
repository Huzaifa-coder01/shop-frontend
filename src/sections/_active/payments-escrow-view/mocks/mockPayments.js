// ----------------------------------------------------------------------
// Escrow ledger mock data tuned for payments & escrow workflows:
// - Held, releasable, released, refunded, disputed, pending, failed
// - Global, category-level and owner overrides for commission
// - Service fee & tax, payout schedule, manual reasons, and retry flows
// ----------------------------------------------------------------------

function member({ userId, name, amountOwed, paymentMethod, status, paidAt = null, failedAt = null, failureReason = null, note = null }) {
  return { userId, name, avatarUrl: '', amountOwed, paymentMethod, status, paidAt, failedAt, failureReason, note };
}

export const ESCROW_CONFIG = {
  globalCommissionRate: 0.12,
  categoryCommissionRates: {
    property: 0.18,
    vehicle: 0.1,
    driver: 0.06,
    deposit: 0.12,
  },
  serviceFee: 35,
  taxRate: 0.08,
  payoutSchedules: ['Instant', 'Weekly', 'Monthly'],
  ownerOverrides: {
    'Sierra Holdings': 0.14,
    'FleetFlow Partners': 0.08,
    'Northstar Driver Ops': 0.04,
  },
};

const RAW_PAYMENTS = [
  {
    id: 'ESC-10482',
    type: 'Property Booking',
    title: 'Sierra Hills Villa — Check-in Week 1',
    category: 'Property',
    ownerName: 'Sierra Holdings',
    initiatedByName: 'Ava Patel',
    totalAmount: 4200,
    feeCollected: 756,
    commissionAmount: 756,
    serviceFee: 120,
    tax: 210,
    netPayout: 3114,
    feeRuleLabel: 'Global 12% + property override 18%',
    status: 'Held',
    paymentMethod: 'Stripe',
    releaseRule: 'Auto release 72h after check-in',
    payoutSchedule: 'Weekly',
    manualReason: null,
    members: [member({ userId: 'USR-210', name: 'Ava Patel', amountOwed: 4200, paymentMethod: 'Stripe', status: 'Held', paidAt: '2026-08-18T12:05:00Z' })],
    createdAt: '2026-08-18T10:00:00Z',
    completedAt: null,
    relatedTransactionIds: [],
    supportTicket: null,
  },
  {
    id: 'ESC-20431',
    type: 'Vehicle Booking',
    title: 'Range Rover SUV — Weekend Rental',
    category: 'Vehicle',
    ownerName: 'FleetFlow Partners',
    initiatedByName: 'Ethan Ross',
    totalAmount: 1950,
    feeCollected: 195,
    commissionAmount: 195,
    serviceFee: 60,
    tax: 95,
    netPayout: 1600,
    feeRuleLabel: 'Vehicle category 10% + negotiated override',
    status: 'Releasable',
    paymentMethod: 'Stripe',
    releaseRule: 'Event completion + 24h grace window',
    payoutSchedule: 'Instant',
    manualReason: null,
    members: [member({ userId: 'USR-310', name: 'FleetFlow Partners', amountOwed: 1950, paymentMethod: 'Stripe', status: 'Releasable', paidAt: '2026-08-21T18:15:00Z' })],
    createdAt: '2026-08-20T09:00:00Z',
    completedAt: '2026-08-21T18:15:00Z',
    relatedTransactionIds: [],
    supportTicket: null,
  },
  {
    id: 'ESC-30574',
    type: 'Driver Payout',
    title: 'Driver settlement — Airport transfer',
    category: 'Driver',
    ownerName: 'Northstar Driver Ops',
    initiatedByName: 'Maya Singh',
    totalAmount: 860,
    feeCollected: 51.6,
    commissionAmount: 51.6,
    serviceFee: 15,
    tax: 42,
    netPayout: 751.4,
    feeRuleLabel: 'Driver category 6% + partner override',
    status: 'Released',
    paymentMethod: 'Bank Transfer',
    releaseRule: 'Trip completed + 12h payout window',
    payoutSchedule: 'Weekly',
    manualReason: null,
    members: [member({ userId: 'USR-410', name: 'Northstar Driver Ops', amountOwed: 860, paymentMethod: 'Bank Transfer', status: 'Released', paidAt: '2026-08-23T08:30:00Z' })],
    createdAt: '2026-08-20T15:50:00Z',
    completedAt: '2026-08-23T08:30:00Z',
    relatedTransactionIds: [],
    supportTicket: null,
  },
  {
    id: 'ESC-40962',
    type: 'Security Deposit',
    title: 'Downtown Loft security deposit',
    category: 'Property',
    ownerName: 'Harbor & Co',
    initiatedByName: 'Olivia Chen',
    totalAmount: 1800,
    feeCollected: 216,
    commissionAmount: 216,
    serviceFee: 48,
    tax: 90,
    netPayout: 1446,
    feeRuleLabel: 'Property deposit class 12%',
    status: 'Refunded',
    paymentMethod: 'Wallet',
    releaseRule: 'Manual refund after tenant departure',
    payoutSchedule: 'Monthly',
    manualReason: 'Damage claim deducted from deposit',
    members: [member({ userId: 'USR-510', name: 'Harbor & Co', amountOwed: 1800, paymentMethod: 'Wallet', status: 'Refunded', paidAt: '2026-08-15T16:00:00Z' })],
    createdAt: '2026-08-05T11:30:00Z',
    completedAt: '2026-08-15T16:00:00Z',
    relatedTransactionIds: [],
    supportTicket: { id: 'TCKT-5418', status: 'Resolved', subject: 'Partial refund requested after inspection' },
  },
  {
    id: 'ESC-51244',
    type: 'Property Booking',
    title: 'Bayview Condo — cancellation handling',
    category: 'Property',
    ownerName: 'Harbor & Co',
    initiatedByName: 'Daniel Brooks',
    totalAmount: 2600,
    feeCollected: 312,
    commissionAmount: 312,
    serviceFee: 70,
    tax: 130,
    netPayout: 2088,
    feeRuleLabel: 'Property category 12% default',
    status: 'Disputed',
    paymentMethod: 'Stripe',
    releaseRule: 'Chargeback review in progress',
    payoutSchedule: 'Monthly',
    manualReason: 'Guest disputed cleanliness and lockbox issue',
    members: [member({ userId: 'USR-610', name: 'Daniel Brooks', amountOwed: 2600, paymentMethod: 'Stripe', status: 'Disputed', paidAt: '2026-08-22T09:00:00Z' })],
    createdAt: '2026-08-12T14:00:00Z',
    completedAt: null,
    relatedTransactionIds: [],
    supportTicket: { id: 'TCKT-5511', status: 'Open', subject: 'Chargeback evidence being collected' },
  },
  {
    id: 'ESC-61408',
    type: 'Vehicle Booking',
    title: 'Tesla Model Y — failed card retry',
    category: 'Vehicle',
    ownerName: 'FleetFlow Partners',
    initiatedByName: 'Noah Reed',
    totalAmount: 1340,
    feeCollected: 134,
    commissionAmount: 134,
    serviceFee: 42,
    tax: 66,
    netPayout: 1098,
    feeRuleLabel: 'Vehicle category 10% + retry rule',
    status: 'Failed',
    paymentMethod: 'Stripe',
    releaseRule: 'Retry after failed card authorization',
    payoutSchedule: 'Instant',
    manualReason: 'Card declined by issuing bank',
    members: [
      member({
        userId: 'USR-710',
        name: 'Noah Reed',
        amountOwed: 1340,
        paymentMethod: 'Stripe',
        status: 'Failed',
        failedAt: '2026-08-24T09:45:00Z',
        failureReason: 'Card declined',
      }),
    ],
    createdAt: '2026-08-24T08:40:00Z',
    completedAt: '2026-08-24T09:45:00Z',
    relatedTransactionIds: [],
    supportTicket: null,
  },
  {
    id: 'ESC-71825',
    type: 'Property Booking',
    title: 'City Loft — final settlement',
    category: 'Property',
    ownerName: 'Sierra Holdings',
    initiatedByName: 'Liam Romero',
    totalAmount: 3900,
    feeCollected: 702,
    commissionAmount: 702,
    serviceFee: 105,
    tax: 195,
    netPayout: 2898,
    feeRuleLabel: 'Property override 18% applied',
    status: 'Pending',
    paymentMethod: 'Bank Transfer',
    releaseRule: 'Manual approval required before release',
    payoutSchedule: 'Monthly',
    manualReason: 'Awaiting owner confirmation on final inspection punch list',
    members: [member({ userId: 'USR-810', name: 'Liam Romero', amountOwed: 3900, paymentMethod: 'Bank Transfer', status: 'Pending', paidAt: '2026-08-28T18:00:00Z' })],
    createdAt: '2026-08-27T12:20:00Z',
    completedAt: null,
    relatedTransactionIds: [],
    supportTicket: null,
  },
];

function buildAuditLog(txn) {
  const events = [{ action: `Escrow created by ${txn.initiatedByName}`, actor: txn.initiatedByName, timestamp: txn.createdAt }];

  if (txn.members.length) {
    events.push({
      action: `Escrow held for ${txn.members.length} party${txn.members.length === 1 ? '' : 'ies'}`,
      actor: 'System',
      timestamp: txn.createdAt,
    });
  }

  txn.members.forEach((currentMember) => {
    if (currentMember.failedAt) {
      events.push({ action: `${currentMember.name} payment failed: ${currentMember.failureReason}`, actor: currentMember.name, timestamp: currentMember.failedAt });
    }
    if (currentMember.status === 'Released' && currentMember.paidAt) {
      events.push({ action: `${currentMember.name} released`, actor: currentMember.name, timestamp: currentMember.paidAt });
    }
    if (currentMember.status === 'Disputed' && currentMember.paidAt) {
      events.push({ action: `${currentMember.name} disputed payout`, actor: 'Support', timestamp: currentMember.paidAt });
    }
    if (currentMember.status === 'Refunded' && currentMember.paidAt) {
      events.push({ action: `${currentMember.name} refund processed`, actor: 'Finance', timestamp: currentMember.paidAt });
    }
  });

  if (txn.status === 'Failed' && txn.manualReason) {
    events.push({ action: `Manual reason logged: ${txn.manualReason}`, actor: 'System', timestamp: txn.completedAt || txn.createdAt });
  }

  if (txn.status === 'Releasable') {
    events.push({ action: 'Automatic rules satisfied; release pending approval', actor: 'System', timestamp: txn.completedAt || txn.createdAt });
  }

  if (txn.completedAt) {
    const finalActionByStatus = {
      Held: 'Escrow held pending release',
      Releasable: 'Escrow marked releasable',
      Released: 'Escrow released to owner',
      Refunded: 'Escrow refunded to customer',
      Disputed: 'Dispute opened for review',
      Failed: 'Escrow failed and retried',
      Pending: 'Payout queued for approval',
    };

    events.push({
      action: finalActionByStatus[txn.status] || `Escrow marked ${txn.status}`,
      actor: 'System',
      timestamp: txn.completedAt,
    });
  }

  events.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  return events;
}

function buildNotifications(txn) {
  if (!txn.members.length) return [];

  return txn.members.map((currentMember, index) => {
    const sentAt = new Date(txn.createdAt);
    sentAt.setHours(sentAt.getHours() + index + 1);

    return {
      type: currentMember.status === 'Failed' ? 'Payout Failed Alert' : currentMember.status === 'Disputed' ? 'Dispute Notice' : 'Escrow Update',
      recipient: currentMember.name,
      timestamp: sentAt.toISOString(),
      deliveryStatus: index % 3 === 2 ? 'Delivered' : 'Sent',
    };
  });
}

// ----------------------------------------------------------------------

export const MOCK_PAYMENTS = RAW_PAYMENTS.map((txn) => ({
  ...txn,
  auditLog: buildAuditLog(txn),
  notificationsSent: buildNotifications(txn),
}));
