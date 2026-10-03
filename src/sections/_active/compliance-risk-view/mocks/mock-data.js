// ----------------------------------------------------------------------
// Mock suspicious-activity flags. `auditLog` mirrors the shape
// ActivityTimeline expects (see src/components/activity-timeline).
// ----------------------------------------------------------------------

function auditEvent({ action, actor, timestamp }) {
  return { action, actor, timestamp };
}

export const RISK_FLAGS_DUMMY_DATA = [
  {
    id: 'RSK-2001',
    entityName: 'Hassan Raza',
    entityType: 'User',
    flagType: 'High Velocity',
    riskScore: 82,
    relatedTransactionId: 'TXN-88512',
    triggeredAt: '2026-07-06T10:20:00Z',
    status: 'New',
    reviewedBy: null,
    detail: '6 contributions totalling £1,200 within 15 minutes — exceeds configured per-user velocity limit (£800 / hour).',
    auditLog: [auditEvent({ action: 'Flag raised — velocity limit exceeded', actor: 'System', timestamp: '2026-07-06T10:20:00Z' })],
  },
  {
    id: 'RSK-1998',
    entityName: 'Trip to Spain 2026',
    entityType: 'Group',
    flagType: 'Unusual Amount',
    riskScore: 58,
    relatedTransactionId: 'TXN-88490',
    triggeredAt: '2026-07-05T18:45:00Z',
    status: 'Reviewing',
    reviewedBy: 'Layla Ahmed (Compliance)',
    detail: 'Single contribution of £950 is 6.3x this group’s average contribution size.',
    auditLog: [
      auditEvent({ action: 'Flag raised — amount anomaly', actor: 'System', timestamp: '2026-07-05T18:45:00Z' }),
      auditEvent({ action: 'Picked up for review', actor: 'Layla Ahmed', timestamp: '2026-07-06T09:00:00Z' }),
    ],
  },
  {
    id: 'RSK-1990',
    entityName: 'Zeeshan Ali',
    entityType: 'User',
    flagType: 'New Device High Value',
    riskScore: 91,
    relatedTransactionId: 'TXN-88355',
    triggeredAt: '2026-07-03T08:10:00Z',
    status: 'Escalated',
    reviewedBy: 'Layla Ahmed (Compliance)',
    detail: 'First transaction from a new device was a £500 card top-up — combined with high risk score, escalated for manual KYC re-check.',
    auditLog: [
      auditEvent({ action: 'Flag raised — new device + high value', actor: 'System', timestamp: '2026-07-03T08:10:00Z' }),
      auditEvent({ action: 'Picked up for review', actor: 'Layla Ahmed', timestamp: '2026-07-03T10:00:00Z' }),
      auditEvent({ action: 'Escalated — KYC re-verification requested', actor: 'Layla Ahmed', timestamp: '2026-07-03T10:30:00Z' }),
    ],
  },
  {
    id: 'RSK-1975',
    entityName: 'Ahmed Khan',
    entityType: 'User',
    flagType: 'Multiple Failed KYC',
    riskScore: 70,
    relatedTransactionId: null,
    triggeredAt: '2026-06-29T13:00:00Z',
    status: 'Escalated',
    reviewedBy: 'Layla Ahmed (Compliance)',
    detail: '3 failed KYC verification attempts within 48 hours; account Escalated pending manual document review.',
    auditLog: [
      auditEvent({ action: 'Flag raised — repeated KYC failure', actor: 'System', timestamp: '2026-06-29T13:00:00Z' }),
      auditEvent({ action: 'Picked up for review', actor: 'Layla Ahmed', timestamp: '2026-06-29T15:00:00Z' }),
      auditEvent({ action: 'Account Escalated pending manual review', actor: 'Layla Ahmed', timestamp: '2026-06-29T15:20:00Z' }),
    ],
  },
  {
    id: 'RSK-1960',
    entityName: 'Fatima Noor',
    entityType: 'User',
    flagType: 'Rapid Card Spend',
    riskScore: 45,
    relatedTransactionId: 'TXN-87901',
    triggeredAt: '2026-06-24T16:30:00Z',
    status: 'Cleared',
    reviewedBy: 'Omar Siddiqui (Finance)',
    detail: 'Virtual card used 4 times within an hour at the same merchant — confirmed as a legitimate split bill payment.',
    auditLog: [
      auditEvent({ action: 'Flag raised — rapid card spend', actor: 'System', timestamp: '2026-06-24T16:30:00Z' }),
      auditEvent({ action: 'Picked up for review', actor: 'Omar Siddiqui', timestamp: '2026-06-25T09:00:00Z' }),
      auditEvent({ action: 'Cleared — confirmed legitimate merchant split', actor: 'Omar Siddiqui', timestamp: '2026-06-25T09:15:00Z' }),
    ],
  },
  {
    id: 'RSK-1942',
    entityName: 'Office Lunch Club',
    entityType: 'Group',
    flagType: 'High Velocity',
    riskScore: 33,
    relatedTransactionId: 'TXN-87610',
    triggeredAt: '2026-06-18T12:00:00Z',
    status: 'Cleared',
    reviewedBy: 'Layla Ahmed (Compliance)',
    detail: 'Weekly recurring group hit velocity threshold on a known, established pattern — cleared as expected behaviour.',
    auditLog: [
      auditEvent({ action: 'Flag raised — velocity limit exceeded', actor: 'System', timestamp: '2026-06-18T12:00:00Z' }),
      auditEvent({ action: 'Cleared — known recurring pattern', actor: 'Layla Ahmed', timestamp: '2026-06-18T14:00:00Z' }),
    ],
  },
];
