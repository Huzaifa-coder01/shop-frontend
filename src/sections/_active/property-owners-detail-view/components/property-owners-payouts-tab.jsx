import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';

import { PAYOUT_STATUS_COLOR } from '../../property-owners-view/property-owners-config';

// ----------------------------------------------------------------------

export function PropertyOwnerPayoutsTab({ owner }) {
  const payouts = owner?.payouts || [];
  const payoutStatus = owner?.payout?.status || owner?.payoutStatus || 'not_configured';
  const totalEarnings = owner?.payout?.totalEarned ?? owner?.totalEarnings ?? 0;
  const paidOut = owner?.paidOut ?? owner?.payout?.paidOut ?? 0;
  const pending = owner?.payout?.pendingAmount ?? owner?.pendingPayout ?? 0;

  return (
    <Grid container spacing={3}>
      <Grid xs={12} md={5}>
        <Card>
          <CardHeader title="Payout Account" subheader="Account status and configuration" />

          <Stack spacing={2} sx={{ p: 3 }}>
            <Info
              label="Status"
              value={
                <Label variant="soft" color={PAYOUT_STATUS_COLOR[payoutStatus] || 'default'}>
                  {formatStatus(payoutStatus)}
                </Label>
              }
            />

            <Info label="Account Holder" value={owner?.payout?.accountName || owner?.name || 'N/A'} />

            <Info label="Bank" value={owner?.payout?.bankName || 'N/A'} />

            <Info label="Account" value={owner?.payout?.accountLast4 ? `•••• ${owner.payout.accountLast4}` : 'N/A'} />

            <Info label="Currency" value={owner?.payout?.currency || 'GBP'} />

            <Info label="Last Verified" value={owner?.payout?.lastPayout || owner?.payoutAccount?.verifiedAt || 'N/A'} />
          </Stack>

          <Divider />

          <Stack direction="row" spacing={1} sx={{ p: 3 }}>
            <Button variant="outlined" startIcon={<Iconify icon="solar:eye-bold" />}>
              View Account
            </Button>

            <Button variant="contained" startIcon={<Iconify icon="solar:refresh-bold" />}>
              Refresh Status
            </Button>
          </Stack>
        </Card>
      </Grid>

      <Grid xs={12} md={7}>
        <Card>
          <CardHeader title="Payout Summary" subheader="Owner earnings and payout history" />

          <Grid container spacing={2} sx={{ p: 3 }}>
            <Grid xs={12} sm={4}>
              <Summary label="Total Earnings" value={`£${totalEarnings.toLocaleString('en-GB')}`} />
            </Grid>

            <Grid xs={12} sm={4}>
              <Summary label="Paid Out" value={`£${paidOut.toLocaleString('en-GB')}`} />
            </Grid>

            <Grid xs={12} sm={4}>
              <Summary label="Pending" value={`£${pending.toLocaleString('en-GB')}`} />
            </Grid>
          </Grid>

          <Divider />

          <Stack divider={<Divider />}>
            {payouts.length === 0 ? (
              <Box
                sx={{
                  p: 5,
                  textAlign: 'center',
                  color: 'text.disabled',
                }}
              >
                No payout records found.
              </Box>
            ) : (
              payouts.map((payout) => (
                <Stack key={payout._id} direction="row" alignItems="center" spacing={2} sx={{ p: 2.5 }}>
                  <Box sx={{ flex: 1 }}>
                    <Box
                      sx={{
                        typography: 'subtitle2',
                      }}
                    >
                      {payout.reference}
                    </Box>

                    <Box
                      sx={{
                        typography: 'caption',
                        color: 'text.secondary',
                      }}
                    >
                      {payout.date}
                    </Box>
                  </Box>

                  <Box sx={{ typography: 'subtitle2' }}>£{payout.amount}</Box>

                  <Label variant="soft" color={payout.status === 'paid' ? 'success' : payout.status === 'failed' ? 'error' : 'warning'}>
                    {formatStatus(payout.status)}
                  </Label>
                </Stack>
              ))
            )}
          </Stack>
        </Card>
      </Grid>
    </Grid>
  );
}

// ----------------------------------------------------------------------

function Info({ label, value }) {
  return (
    <Stack direction="row" justifyContent="space-between" spacing={2}>
      <Box
        sx={{
          typography: 'body2',
          color: 'text.secondary',
        }}
      >
        {label}
      </Box>

      <Box
        sx={{
          typography: 'subtitle2',
          textAlign: 'right',
        }}
      >
        {value}
      </Box>
    </Stack>
  );
}

Info.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.node,
};

// ----------------------------------------------------------------------

function Summary({ label, value }) {
  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 1.5,
        bgcolor: 'background.neutral',
      }}
    >
      <Box
        sx={{
          typography: 'caption',
          color: 'text.secondary',
        }}
      >
        {label}
      </Box>

      <Box
        sx={{
          typography: 'h6',
          mt: 0.5,
        }}
      >
        {value}
      </Box>
    </Box>
  );
}

Summary.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.node,
};

// ----------------------------------------------------------------------

function formatStatus(value) {
  if (!value) return 'N/A';

  return value.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

PropertyOwnerPayoutsTab.propTypes = {
  owner: PropTypes.object.isRequired,
};
