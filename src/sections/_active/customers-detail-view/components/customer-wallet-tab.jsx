import PropTypes from 'prop-types';

import Grid from '@mui/material/Unstable_Grid2';

import { StatCard } from './stat-card';

// ----------------------------------------------------------------------

export function CustomerWalletTab({ user }) {
  const payments = user?.payments || [];

  const totalPaid = payments.filter((payment) => payment.status === 'paid').reduce((total, payment) => total + (payment.amount || 0), 0);

  const totalRefunded = payments.filter((payment) => payment.status === 'refunded').reduce((total, payment) => total + (payment.amount || 0), 0);

  const totalFailed = payments.filter((payment) => payment.status === 'failed').reduce((total, payment) => total + (payment.amount || 0), 0);

  return (
    <Grid container spacing={3}>
      <Grid xs={12} sm={6} md={3}>
        <StatCard title="Current Wallet Balance" value={`£${(user?.walletBalance ?? 0).toLocaleString()}`} icon="solar:wallet-money-bold" color="primary" />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <StatCard title="Total Spent" value={`£${(user?.totalSpent ?? 0).toLocaleString()}`} icon="solar:card-transfer-bold" color="error" />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <StatCard title="Successful Payments" value={`£${totalPaid.toLocaleString()}`} icon="solar:check-circle-bold" color="success" />
      </Grid>

      <Grid xs={12} sm={6} md={3}>
        <StatCard title="Refunded Payments" value={`£${totalRefunded.toLocaleString()}`} icon="solar:refresh-bold" color="warning" />
      </Grid>

      <Grid xs={12}>
        <StatCard title="Failed Payments" value={`£${totalFailed.toLocaleString()}`} icon="solar:danger-triangle-bold" color="error" />
      </Grid>
    </Grid>
  );
}

CustomerWalletTab.propTypes = {
  user: PropTypes.object,
};
