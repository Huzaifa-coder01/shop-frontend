// ----------------------------------------------------------------------
// Platform settings mock data. Each record is one thing that can be
// changed without shipping a release — a flag, a kill switch, a piece of
// branding, a localisation choice, a legal document, a platform control
// or an enforced standard.
//
// Figures line up with the rest of the panel: the same 8 live cities,
// the same 4.12.0 release System Health reports, the same currencies
// Commission Master charges in.
// ----------------------------------------------------------------------

const DAY = 24 * 60 * 60 * 1000;

const daysAgo = (value) => new Date(Date.now() - value * DAY).toISOString();
const hoursAgo = (value) => new Date(Date.now() - value * 60 * 60 * 1000).toISOString();

// ----------------------------------------------------------------------
// 1-3. FEATURE FLAGS, STAGED ROLLOUT, KILL SWITCHES
// ----------------------------------------------------------------------

const FLAGS = [
  {
    id: 'FF-01',
    name: 'Combo Booking',
    subtitle: 'Book a stay and a car together in one checkout',
    type: 'Feature Flag',
    scope: 'Global',
    rollout: 100,
    enabled: true,
    owner: 'Product',
    updatedAt: daysAgo(3),
    updatedBy: 'Sarah Whitfield',
    detail: { dependsOn: 'Search & Availability, Payments', since: daysAgo(96) },
  },
  {
    id: 'FF-02',
    name: 'Instant Book v2',
    subtitle: 'Skip host approval for verified guests',
    type: 'Feature Flag',
    scope: 'Global',
    rollout: 25,
    enabled: true,
    owner: 'Product',
    updatedAt: hoursAgo(20),
    updatedBy: 'Usman Tariq',
    detail: { dependsOn: 'Verification standards', since: daysAgo(14) },
  },
  {
    id: 'FF-03',
    name: 'New Search Ranking',
    subtitle: 'Ranking model behind the staged weights below',
    type: 'Feature Flag',
    scope: 'Global',
    rollout: 10,
    enabled: true,
    owner: 'Engineering',
    updatedAt: daysAgo(2),
    updatedBy: 'Bilal Ahmed',
    detail: { dependsOn: 'Search ranking weights', since: daysAgo(9) },
  },
  {
    id: 'FF-04',
    name: 'Driver Dispatch v2',
    subtitle: 'Zone-based dispatch, piloting in Karachi',
    type: 'Feature Flag',
    scope: 'Karachi',
    rollout: 5,
    enabled: true,
    owner: 'Operations',
    updatedAt: daysAgo(1),
    updatedBy: 'Ayesha Khan',
    detail: { dependsOn: 'Driver app v3.2.0', since: daysAgo(4) },
  },
  {
    id: 'FF-05',
    name: 'Owner Self-Serve Payouts',
    subtitle: 'Let owners trigger their own payout runs',
    type: 'Feature Flag',
    scope: 'Global',
    rollout: 0,
    enabled: false,
    owner: 'Finance',
    updatedAt: daysAgo(11),
    updatedBy: 'Ayesha Khan',
    detail: { dependsOn: 'Payout authority thresholds', since: null },
  },
  {
    id: 'FF-06',
    name: 'Loyalty Points',
    subtitle: 'Earn and redeem points on completed trips',
    type: 'Feature Flag',
    scope: 'Global',
    rollout: 0,
    enabled: false,
    owner: 'Growth',
    updatedAt: daysAgo(28),
    updatedBy: 'Sarah Whitfield',
    detail: { dependsOn: null, since: null },
  },
];

const KILL_SWITCHES = [
  {
    id: 'KS-01',
    name: 'Bookings — Platform Wide',
    subtitle: 'Stops every new booking across all cities',
    type: 'Feature Flag',
    scope: 'Global',
    killed: false,
    owner: 'Operations',
    updatedAt: daysAgo(40),
    updatedBy: 'Sarah Whitfield',
    detail: { guards: 'All booking creation', lastUsed: daysAgo(210), impact: 'Customers cannot start a new booking' },
  },
  {
    id: 'KS-02',
    name: 'Payouts — Platform Wide',
    subtitle: 'Halts every payout run and release',
    type: 'Feature Flag',
    scope: 'Global',
    killed: false,
    owner: 'Finance',
    updatedAt: daysAgo(40),
    updatedBy: 'Ayesha Khan',
    detail: { guards: 'Payout batches and manual releases', lastUsed: daysAgo(96), impact: 'No money leaves escrow' },
  },
  {
    id: 'KS-03',
    name: 'Bookings — Istanbul',
    subtitle: 'City-level stop, currently engaged',
    type: 'Feature Flag',
    scope: 'Istanbul',
    killed: true,
    owner: 'Operations',
    updatedAt: hoursAgo(6),
    updatedBy: 'Ayesha Khan',
    detail: { guards: 'Booking creation in Istanbul', lastUsed: hoursAgo(6), impact: 'Istanbul is closed to new bookings pending a licence review' },
  },
];

// ----------------------------------------------------------------------
// 4. BRANDING
// ----------------------------------------------------------------------

const BRANDING = [
  {
    id: 'BR-01',
    name: 'Logo & App Icon',
    subtitle: 'Wordmark, app icon and favicon',
    type: 'Branding',
    scope: 'Global',
    value: 'newinsaf-wordmark-v3.svg',
    updatedAt: daysAgo(64),
    updatedBy: 'Design',
    detail: { assets: ['Wordmark (SVG)', 'App icon 1024px', 'Favicon 32px', 'Email header'] },
  },
  {
    id: 'BR-02',
    name: 'Brand Colours',
    subtitle: 'Primary, secondary and accent across every surface',
    type: 'Branding',
    scope: 'Global',
    value: '#00A76F · #1C252E · #FFAB00',
    updatedAt: daysAgo(64),
    updatedBy: 'Design',
    detail: {
      colors: [
        { label: 'Primary', hex: '#00A76F' },
        { label: 'Secondary', hex: '#1C252E' },
        { label: 'Accent', hex: '#FFAB00' },
        { label: 'Error', hex: '#FF5630' },
      ],
    },
  },
  {
    id: 'BR-03',
    name: 'App Name',
    subtitle: 'Shown in stores, headers and notifications',
    type: 'Branding',
    scope: 'Global',
    value: 'New Insaf',
    updatedAt: daysAgo(310),
    updatedBy: 'Sarah Whitfield',
    detail: { legalName: 'New Insaf Cloth House', tagline: 'Stays and cars, together' },
  },
  {
    id: 'BR-04',
    name: 'Email Identity',
    subtitle: 'Sender name, reply-to and footer',
    type: 'Branding',
    scope: 'Global',
    value: 'New Insaf <no-reply@newinsaf.pk>',
    updatedAt: daysAgo(31),
    updatedBy: 'Growth',
    detail: { sender: 'New Insaf', address: 'no-reply@newinsaf.pk', replyTo: 'support@newinsaf.pk', footer: 'New Insaf Cloth House, Lahore · Dubai' },
  },
];

// ----------------------------------------------------------------------
// 5-8. LOCALIZATION
// ----------------------------------------------------------------------

const LOCALIZATION = [
  {
    id: 'LOC-01',
    name: 'Supported Currencies',
    subtitle: 'Currencies customers can be charged in, and the rate source',
    type: 'Localization',
    scope: 'Global',
    value: 'PKR, AED, TRY, USD',
    updatedAt: daysAgo(18),
    updatedBy: 'Ayesha Khan',
    detail: {
      currencies: ['PKR — Pakistani Rupee', 'AED — UAE Dirham', 'TRY — Turkish Lira', 'USD — US Dollar'],
      base: 'USD',
      rateSource: 'Open Exchange Rates',
      refreshMinutes: 15,
    },
  },
  {
    id: 'LOC-02',
    name: 'Languages & Default Locale',
    subtitle: 'What the apps are translated into, and the fallback',
    type: 'Localization',
    scope: 'Global',
    value: 'en, ur, ar, tr — default en',
    updatedAt: daysAgo(42),
    updatedBy: 'Product',
    detail: {
      languages: ['English (en) — 100% translated', 'Urdu (ur) — 96%', 'Arabic (ar) — 92%', 'Turkish (tr) — 88%'],
      defaultLocale: 'en',
      rtl: 'ar, ur',
    },
  },
  {
    id: 'LOC-03',
    name: 'Timezone & Formats',
    subtitle: 'Platform timezone, date and number display',
    type: 'Localization',
    scope: 'Global',
    value: 'UTC · DD MMM YYYY · 1,234.56',
    updatedAt: daysAgo(120),
    updatedBy: 'Engineering',
    detail: {
      timezone: 'UTC (each city renders in its own local time)',
      dateFormat: 'DD MMM YYYY',
      timeFormat: '24-hour',
      numberFormat: '1,234.56',
      firstDayOfWeek: 'Monday',
    },
  },
  {
    id: 'LOC-04',
    name: 'Distance & Measurement Units',
    subtitle: 'Units used in search, listings and driver routing',
    type: 'Localization',
    scope: 'Global',
    value: 'Metric — km, m²',
    updatedAt: daysAgo(120),
    updatedBy: 'Engineering',
    detail: { distance: 'Kilometres', area: 'Square metres', temperature: 'Celsius', perCityOverride: 'None' },
  },
];

// ----------------------------------------------------------------------
// 9, 10, 15. LEGAL DOCUMENTS, CANCELLATION POLICIES, VERSION HISTORY
// ----------------------------------------------------------------------

const LEGAL = [
  {
    id: 'LEG-01',
    name: 'Terms of Service',
    subtitle: 'The master customer agreement',
    type: 'Legal',
    scope: 'Global',
    state: 'Published',
    version: 'v4.2',
    updatedAt: daysAgo(22),
    updatedBy: 'Legal',
    detail: {
      effectiveFrom: daysAgo(22),
      acceptanceRequired: true,
      history: [
        { version: 'v4.2', changedAt: daysAgo(22), changedBy: 'Legal', note: 'Combo booking clauses added' },
        { version: 'v4.1', changedAt: daysAgo(140), changedBy: 'Legal', note: 'Dispute resolution rewritten' },
        { version: 'v4.0', changedAt: daysAgo(320), changedBy: 'Legal', note: 'Annual review' },
      ],
    },
  },
  {
    id: 'LEG-02',
    name: 'Privacy Policy',
    subtitle: 'How customer and owner data is handled',
    type: 'Legal',
    scope: 'Global',
    state: 'Published',
    version: 'v3.8',
    updatedAt: daysAgo(58),
    updatedBy: 'Legal',
    detail: {
      effectiveFrom: daysAgo(58),
      acceptanceRequired: true,
      history: [
        { version: 'v3.8', changedAt: daysAgo(58), changedBy: 'Legal', note: 'Added KYC document retention periods' },
        { version: 'v3.7', changedAt: daysAgo(240), changedBy: 'Legal', note: 'Third-party processor list updated' },
      ],
    },
  },
  {
    id: 'LEG-03',
    name: 'Host Agreement',
    subtitle: 'Terms property owners accept before listing',
    type: 'Legal',
    scope: 'Host',
    state: 'Draft',
    version: 'v2.1',
    updatedAt: hoursAgo(30),
    updatedBy: 'Legal',
    detail: {
      effectiveFrom: null,
      acceptanceRequired: true,
      history: [
        { version: 'v2.1', changedAt: hoursAgo(30), changedBy: 'Legal', note: 'Draft — new commission disclosure' },
        { version: 'v2.0', changedAt: daysAgo(180), changedBy: 'Legal', note: 'Payout schedule terms' },
      ],
    },
  },
  {
    id: 'LEG-04',
    name: 'Driver Agreement',
    subtitle: 'Terms drivers accept before accepting trips',
    type: 'Legal',
    scope: 'Driver',
    state: 'Published',
    version: 'v2.0',
    updatedAt: daysAgo(96),
    updatedBy: 'Legal',
    detail: {
      effectiveFrom: daysAgo(96),
      acceptanceRequired: true,
      history: [{ version: 'v2.0', changedAt: daysAgo(96), changedBy: 'Legal', note: 'Insurance obligations clarified' }],
    },
  },
  {
    id: 'LEG-05',
    name: 'Cancellation Policy Library',
    subtitle: 'The policies owners can attach to a listing',
    type: 'Legal',
    scope: 'Global',
    state: 'Published',
    version: 'v1.6',
    updatedAt: daysAgo(34),
    updatedBy: 'Product',
    detail: {
      effectiveFrom: daysAgo(34),
      policies: [
        'Flexible — full refund up to 24h before check-in',
        'Moderate — full refund up to 5 days before',
        'Strict — 50% refund up to 7 days before',
        'Non-refundable — no refund, 10% cheaper',
        'Cars — free cancellation up to 48h before pickup',
      ],
      history: [
        { version: 'v1.6', changedAt: daysAgo(34), changedBy: 'Product', note: 'Added the cars policy' },
        { version: 'v1.5', changedAt: daysAgo(210), changedBy: 'Product', note: 'Strict window moved to 7 days' },
      ],
    },
  },
];

// ----------------------------------------------------------------------
// 11, 12, 14. PLATFORM CONTROLS
// ----------------------------------------------------------------------

const PLATFORM = [
  {
    id: 'PLT-01',
    name: 'Maintenance Mode',
    subtitle: 'Takes the apps offline behind a custom message',
    type: 'Platform',
    scope: 'Global',
    enabled: false,
    value: 'Off',
    updatedAt: daysAgo(11),
    updatedBy: 'Usman Tariq',
    detail: {
      message: 'New Insaf is briefly down for scheduled maintenance. Bookings already confirmed are unaffected — we will be back shortly.',
      allowlist: 'Admin panel, status page',
      lastUsed: daysAgo(11),
    },
  },
  {
    id: 'PLT-02',
    name: 'Minimum Supported App Version',
    subtitle: 'Below this the apps force an update',
    type: 'Platform',
    scope: 'Global',
    value: 'v4.8.0 · force update on',
    updatedAt: daysAgo(3),
    updatedBy: 'Engineering',
    detail: {
      minimum: 'v4.8.0',
      current: 'v4.12.0',
      forceUpdate: true,
      affectedUsers: 18400,
      message: 'Update New Insaf to keep booking. This version is no longer supported.',
    },
  },
  {
    id: 'PLT-03',
    name: 'Environment',
    subtitle: 'Which configuration set the platform is running',
    type: 'Platform',
    scope: 'Global',
    value: 'Production',
    updatedAt: daysAgo(310),
    updatedBy: 'Engineering',
    detail: {
      environment: 'Production',
      apiBase: 'https://api.newinsaf.pk',
      staging: 'https://staging-api.newinsaf.pk',
      debugTools: false,
      testPayments: false,
    },
  },
];

// ----------------------------------------------------------------------
// 13, 16, 17, 18. ENFORCED STANDARDS
// ----------------------------------------------------------------------

const STANDARDS = [
  {
    id: 'STD-01',
    name: 'Search Ranking Weights',
    subtitle: 'What decides the order of search results',
    type: 'Standards',
    scope: 'Global',
    value: 'Relevance 40 · Rating 25 · Price 20',
    updatedAt: daysAgo(9),
    updatedBy: 'Bilal Ahmed',
    detail: {
      weights: [
        { label: 'Relevance to query', value: 40 },
        { label: 'Owner rating', value: 25 },
        { label: 'Price competitiveness', value: 20 },
        { label: 'Response rate', value: 10 },
        { label: 'Boosted listings', value: 5 },
      ],
      note: 'Staged behind the New Search Ranking flag at 10%.',
    },
  },
  {
    id: 'STD-02',
    name: 'Verification Standards',
    subtitle: 'What each role must provide before going live',
    type: 'Standards',
    scope: 'All roles',
    value: 'Customer 1 · Host 4 · Driver 5 checks',
    updatedAt: daysAgo(26),
    updatedBy: 'Layla Ahmed',
    detail: {
      roles: [
        { role: 'Customer', requirements: ['Verified email or phone'] },
        { role: 'Host', requirements: ['Government ID', 'Proof of ownership', 'Bank account', 'Tax registration'] },
        { role: 'Driver', requirements: ['Government ID', 'Driving licence', 'Vehicle registration', 'Insurance certificate', 'Background check'] },
      ],
    },
  },
  {
    id: 'STD-03',
    name: 'Moderation Policy',
    subtitle: 'How listings and reviews are screened',
    type: 'Standards',
    scope: 'Listings & Reviews',
    value: 'Auto-screen, manual on flag',
    updatedAt: daysAgo(48),
    updatedBy: 'Layla Ahmed',
    detail: {
      listings: 'Auto-screened on submission; manual review when the photo or price checks fail',
      reviews: 'Published immediately, auto-screened for abuse, removed on two valid reports',
      turnaround: '4 hours',
      autoRejectScore: 85,
    },
  },
  {
    id: 'STD-04',
    name: 'Insurance & Document Compliance',
    subtitle: 'Cover and paperwork owners and drivers must hold',
    type: 'Standards',
    scope: 'Host & Driver',
    value: 'Expiry blocks listing',
    updatedAt: hoursAgo(40),
    updatedBy: 'Layla Ahmed',
    detail: {
      rules: [
        'Vehicle insurance must be valid for the whole booking window',
        'Driver licence expiring within 30 days blocks new trips',
        'Property liability cover required in AE and TR',
        'Documents re-verified every 12 months',
      ],
      graceDays: 7,
      blocking: true,
    },
  },
];

// ----------------------------------------------------------------------
// IN-MEMORY STORE
//
// The module mutates these copies so a toggle, a kill or a publish is
// still there when you come back to the list.
// ----------------------------------------------------------------------

let flags = [...FLAGS];
let killSwitches = [...KILL_SWITCHES];
let legal = [...LEGAL];
let platform = [...PLATFORM];

const branding = [...BRANDING];
const localization = [...LOCALIZATION];
const standards = [...STANDARDS];

const touch = (record, actor = 'Super Admin') => ({ ...record, updatedAt: new Date().toISOString(), updatedBy: actor });

export const getFlags = () => flags;
export const getKillSwitches = () => killSwitches;
export const getBranding = () => branding;
export const getLocalization = () => localization;
export const getLegalDocuments = () => legal;
export const getPlatformControls = () => platform;
export const getStandards = () => standards;

// --- 1, 2. flags and staged rollout ---

export function toggleFlag(flagId, actor) {
  flags = flags.map((flag) => (flag.id === flagId ? touch({ ...flag, enabled: !flag.enabled, rollout: flag.enabled ? 0 : 100 }, actor) : flag));
  return flags;
}

export function setRollout(flagId, rollout, actor) {
  const clamped = Math.max(0, Math.min(100, Number(rollout) || 0));
  flags = flags.map((flag) => (flag.id === flagId ? touch({ ...flag, rollout: clamped, enabled: clamped > 0 }, actor) : flag));
  return flags;
}

// --- 3. kill switches ---

export function setKilled(switchId, killed, actor) {
  killSwitches = killSwitches.map((item) => (item.id === switchId ? touch({ ...item, killed }, actor) : item));
  return killSwitches;
}

// --- 9, 15. legal documents and their version history ---

export function publishDocument(documentId, actor = 'Super Admin') {
  legal = legal.map((document) => {
    if (document.id !== documentId) return document;

    const history = [
      { version: document.version, changedAt: new Date().toISOString(), changedBy: actor, note: 'Published' },
      ...(document.detail.history ?? []).filter((entry) => entry.version !== document.version),
    ];

    return touch({ ...document, state: 'Published', detail: { ...document.detail, effectiveFrom: new Date().toISOString(), history } }, actor);
  });

  return legal;
}

// --- 11. maintenance mode ---

export function toggleMaintenance(controlId, actor) {
  platform = platform.map((control) => (control.id === controlId ? touch({ ...control, enabled: !control.enabled, value: control.enabled ? 'Off' : 'On' }, actor) : control));
  return platform;
}

export function setMaintenanceMessage(controlId, message, actor) {
  platform = platform.map((control) => (control.id === controlId ? touch({ ...control, detail: { ...control.detail, message } }, actor) : control));
  return platform;
}
