// ----------------------------------------------------------------------
// Dynamic commission experiments. Each record is a live test of one
// commission rate against the rule that would otherwise apply, run on a
// slice of a segment or a city.
//
// The control rate on each experiment is the rate `resolveCommission`
// returns for that scope today, so an experiment never contradicts the
// rule it is testing against.
// ----------------------------------------------------------------------

const DAY = 24 * 60 * 60 * 1000;

const daysAgo = (value) => new Date(Date.now() - value * DAY).toISOString();
const daysFromNow = (value) => new Date(Date.now() + value * DAY).toISOString();

// ----------------------------------------------------------------------

export const COMMISSION_EXPERIMENTS = [
  {
    id: 'EXP-CM-01',
    name: 'Lahore stays — 11% vs 12%',
    hypothesis: 'A point off the baseline in Lahore wins enough new listings to more than pay for itself.',
    segmentType: 'city',
    segmentId: 'CITY-LHE',
    segmentLabel: 'Lahore',
    category: 'stays',
    controlValue: 12,
    variantValue: 11,
    trafficPct: 50,
    status: 'Running',
    startedAt: daysAgo(21),
    endsAt: daysFromNow(9),
    owner: 'Sarah Whitfield',
    metrics: {
      controlBookings: 1284,
      variantBookings: 1412,
      controlCommission: 184600,
      variantCommission: 186400,
      controlListings: 486,
      variantListings: 542,
    },
    note: 'Variant is ahead on both listings and total commission despite the lower rate.',
  },
  {
    id: 'EXP-CM-02',
    name: 'New owners — 9% for first 90 days',
    hypothesis: 'A lower introductory rate converts more new owners into their second listing.',
    segmentType: 'segment',
    segmentId: 'SEG-NEW-OWNER',
    segmentLabel: 'Owners in their first 90 days',
    category: 'stays',
    controlValue: 12,
    variantValue: 9,
    trafficPct: 30,
    status: 'Running',
    startedAt: daysAgo(34),
    endsAt: daysFromNow(26),
    owner: 'Omar Siddiqui',
    metrics: {
      controlBookings: 486,
      variantBookings: 512,
      controlCommission: 62400,
      variantCommission: 49800,
      controlListings: 148,
      variantListings: 212,
    },
    note: 'More listings, less commission per booking — needs the retention figure before a call.',
  },
  {
    id: 'EXP-CM-03',
    name: 'Dubai cars — 15% vs 14%',
    hypothesis: 'Dubai car demand is inelastic enough to carry a point more than the city rate.',
    segmentType: 'city',
    segmentId: 'CITY-DXB',
    segmentLabel: 'Dubai',
    category: 'cars',
    controlValue: 14,
    variantValue: 15,
    trafficPct: 25,
    status: 'Concluded',
    startedAt: daysAgo(96),
    endsAt: daysAgo(12),
    owner: 'Omar Siddiqui',
    outcome: 'Variant lost',
    metrics: {
      controlBookings: 842,
      variantBookings: 694,
      controlCommission: 96200,
      variantCommission: 84600,
      controlListings: 214,
      variantListings: 198,
    },
    note: 'Bookings fell 18% — demand was more elastic than expected. Rolled back to the 14% Dubai rate.',
  },
  {
    id: 'EXP-CM-04',
    name: 'Combo bundles — 8% vs 10%',
    hypothesis: 'A cheaper combo rate pushes more customers from a single booking to a bundle.',
    segmentType: 'segment',
    segmentId: 'SEG-COMBO',
    segmentLabel: 'Customers booking stays and cars together',
    category: 'combo',
    controlValue: 10,
    variantValue: 8,
    trafficPct: 40,
    status: 'Concluded',
    startedAt: daysAgo(140),
    endsAt: daysAgo(62),
    owner: 'Sarah Whitfield',
    outcome: 'Variant won',
    metrics: {
      controlBookings: 486,
      variantBookings: 742,
      controlCommission: 48600,
      variantCommission: 59400,
      controlListings: 0,
      variantListings: 0,
    },
    note: 'Won clearly — bundle volume more than covered the lower rate. Folded into the combo rule.',
  },
  {
    id: 'EXP-CM-05',
    name: 'Karachi stays — 13% vs 12%',
    hypothesis: 'Karachi can carry the Islamabad rate.',
    segmentType: 'city',
    segmentId: 'CITY-KHI',
    segmentLabel: 'Karachi',
    category: 'stays',
    controlValue: 12,
    variantValue: 13,
    trafficPct: 20,
    status: 'Draft',
    startedAt: null,
    endsAt: null,
    owner: 'Omar Siddiqui',
    metrics: null,
    note: 'Waiting for the Lahore experiment to conclude so the two do not overlap.',
  },
  {
    id: 'EXP-CM-06',
    name: 'High-volume owners — 10.5% tier',
    hypothesis: 'Owners over 40 listings stay longer on a published tier than on a negotiated deal.',
    segmentType: 'segment',
    segmentId: 'SEG-HIGH-VOLUME',
    segmentLabel: 'Owners with 40+ listings',
    category: 'stays',
    controlValue: 12,
    variantValue: 10.5,
    trafficPct: 100,
    status: 'Paused',
    startedAt: daysAgo(48),
    endsAt: daysFromNow(12),
    owner: 'Sarah Whitfield',
    metrics: {
      controlBookings: 240,
      variantBookings: 248,
      controlCommission: 34800,
      variantCommission: 31200,
      controlListings: 86,
      variantListings: 88,
    },
    note: 'Paused while the Skyline Residences owner deal is renegotiated — the two overlap.',
  },
];

// ----------------------------------------------------------------------
// IN-MEMORY STORE
// ----------------------------------------------------------------------

let experiments = [...COMMISSION_EXPERIMENTS];

export const getExperiments = () => experiments;

const touch = (experiment, fields) => ({ ...experiment, ...fields });

export function startExperiment(experimentId, actor = 'Super Admin') {
  experiments = experiments.map((experiment) =>
    experiment.id === experimentId
      ? touch(experiment, {
          status: 'Running',
          startedAt: new Date().toISOString(),
          endsAt: new Date(Date.now() + 30 * DAY).toISOString(),
          owner: actor,
        })
      : experiment
  );
  return experiments;
}

export function pauseExperiment(experimentId) {
  experiments = experiments.map((experiment) => (experiment.id === experimentId ? touch(experiment, { status: 'Paused' }) : experiment));
  return experiments;
}

export function resumeExperiment(experimentId) {
  experiments = experiments.map((experiment) => (experiment.id === experimentId ? touch(experiment, { status: 'Running' }) : experiment));
  return experiments;
}

// Concluding records which side won, judged on total commission earned
export function concludeExperiment(experimentId, actor = 'Super Admin') {
  experiments = experiments.map((experiment) => {
    if (experiment.id !== experimentId) return experiment;

    const metrics = experiment.metrics;
    const won = metrics ? metrics.variantCommission > metrics.controlCommission : false;

    return touch(experiment, {
      status: 'Concluded',
      endsAt: new Date().toISOString(),
      outcome: won ? 'Variant won' : 'Variant lost',
      concludedBy: actor,
    });
  });

  return experiments;
}
