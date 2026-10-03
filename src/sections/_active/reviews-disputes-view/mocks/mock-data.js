// ----------------------------------------------------------------------
// Review moderation queue and dispute-resolution mock data.
// The audit log mirrors the shape expected by ActivityTimeline while
// matching the new review moderation and support workflow requirements.
// ----------------------------------------------------------------------

function auditEvent({ action, actor, timestamp }) {
  return { action, actor, timestamp };
}

export const DISPUTES_DUMMY_DATA = [
  {
    id: 'REV-1042',
    product: 'Vela Travel Backpack',
    reviewer: 'Aisha Ali',
    rating: 2,
    type: 'Inaccurate Details',
    reasonCode: 'Inaccurate Details',
    status: 'Needs Edit',
    submittedAt: '2026-08-30T11:15:00Z',
    updatedAt: '2026-09-01T09:45:00Z',
    moderationDueAt: '2026-09-02T18:00:00Z',
    assignedTo: 'Nadia Khan (Trust & Safety)',
    reviewSummary: 'The product description did not match the actual size and colour.',
    auditLog: [
      auditEvent({ action: 'Review submitted by customer', actor: 'System', timestamp: '2026-08-30T11:15:00Z' }),
      auditEvent({ action: 'Flagged for inaccurate listing details', actor: 'Nadia Khan', timestamp: '2026-09-01T09:45:00Z' }),
      auditEvent({ action: 'Requested product photo verification', actor: 'Nadia Khan', timestamp: '2026-09-01T10:15:00Z' }),
    ],
  },
  {
    id: 'REV-1038',
    product: 'Northstar Wireless Charger',
    reviewer: 'Junaid Rahman',
    rating: 5,
    type: 'Spam or Promotional',
    reasonCode: 'Spam or Promotional',
    status: 'Pending',
    submittedAt: '2026-09-01T08:30:00Z',
    updatedAt: '2026-09-01T12:10:00Z',
    moderationDueAt: '2026-09-03T12:00:00Z',
    assignedTo: 'Evelyn Ross (Moderation)',
    reviewSummary: 'Payment required to leave a positive remark; suspicious promotional content.',
    auditLog: [
      auditEvent({ action: 'Review submitted by customer', actor: 'System', timestamp: '2026-09-01T08:30:00Z' }),
      auditEvent({ action: 'Assigned to Evelyn Ross', actor: 'System', timestamp: '2026-09-01T09:00:00Z' }),
    ],
  },
  {
    id: 'REV-1024',
    product: 'Luma Smart Home Hub',
    reviewer: 'Sara Mir',
    rating: 1,
    type: 'Harassment',
    reasonCode: 'Harassment',
    status: 'Rejected',
    submittedAt: '2026-08-24T15:00:00Z',
    updatedAt: '2026-08-29T16:40:00Z',
    moderationDueAt: '2026-08-30T18:00:00Z',
    assignedTo: 'Omar Ali (Trust Ops)',
    reviewSummary: 'Review contains abusive language aimed at another buyer in the community forum.',
    auditLog: [
      auditEvent({ action: 'Review reported by community user', actor: 'System', timestamp: '2026-08-24T15:00:00Z' }),
      auditEvent({ action: 'Harassment policy applied', actor: 'Omar Ali', timestamp: '2026-08-29T16:40:00Z' }),
      auditEvent({ action: 'Review rejected and hidden from public listing', actor: 'System', timestamp: '2026-08-29T16:40:00Z' }),
    ],
  },
  {
    id: 'REV-1009',
    product: 'PureSip Bottle',
    reviewer: 'Mehmood Khan',
    rating: 3,
    type: 'Fake Review',
    reasonCode: 'Fake Review',
    status: 'Unpublished',
    submittedAt: '2026-08-17T09:05:00Z',
    updatedAt: '2026-08-20T11:25:00Z',
    moderationDueAt: '2026-08-22T18:00:00Z',
    assignedTo: 'Rida Noor (Risk)',
    reviewSummary: 'Review activity shows duplicate account pattern and previous fraudulent submissions.',
    auditLog: [
      auditEvent({ action: 'Duplicate review pattern detected', actor: 'System', timestamp: '2026-08-17T09:05:00Z' }),
      auditEvent({ action: 'Unpublished pending fraud investigation', actor: 'Rida Noor', timestamp: '2026-08-20T11:25:00Z' }),
    ],
  },
  {
    id: 'REV-0997',
    product: 'Boreal Office Chair',
    reviewer: 'Noor Fatima',
    rating: 4,
    type: 'Counterfeit Purchase',
    reasonCode: 'Counterfeit Purchase',
    status: 'Approved',
    submittedAt: '2026-08-08T14:20:00Z',
    updatedAt: '2026-08-10T18:45:00Z',
    moderationDueAt: '2026-08-11T18:00:00Z',
    assignedTo: 'Mariam Aqeel (Commerce Ops)',
    reviewSummary: 'Verified purchase matched order metadata; approved after identity recheck.',
    auditLog: [
      auditEvent({ action: 'Verification passed for purchase order', actor: 'Mariam Aqeel', timestamp: '2026-08-10T18:30:00Z' }),
      auditEvent({ action: 'Rating recalculated; listing score updated', actor: 'System', timestamp: '2026-08-10T18:45:00Z' }),
    ],
  },
];
