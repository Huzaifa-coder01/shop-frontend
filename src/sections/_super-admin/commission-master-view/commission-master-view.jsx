import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Tab from '@mui/material/Tab';

import { paths } from 'src/routes/paths';

import { useTabs } from 'src/hooks/use-tabs';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { CustomTabs } from 'src/components/custom-tabs';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';

import { CommissionRulesTab } from './components/commission-rules-tab';
import { EscrowLedgerTab } from './components/escrow-ledger-tab';
import { FeesTaxTab } from './components/fees-tax-tab';
import { FinanceExportTab } from './components/finance-export-tab';
import { GatewaysTab } from './components/gateways-tab';
import { PayoutsTab } from './components/payouts-tab';
import { RefundsDisputesTab } from './components/refunds-disputes-tab';
import { WithholdingsTab } from './components/withholdings-tab';
import { getDisputes, getPayoutBatches, getRefundRequests } from './mocks/mock-finance';

// ----------------------------------------------------------------------

const TABS = [
  { value: 'escrow', label: 'Escrow Ledger', icon: 'solar:wallet-money-bold' },
  { value: 'commission', label: 'Commission', icon: 'solar:sale-bold' },
  { value: 'fees', label: 'Fees & Tax', icon: 'solar:bill-list-bold' },
  { value: 'payouts', label: 'Payouts', icon: 'solar:hand-money-bold' },
  { value: 'refunds', label: 'Refunds & Disputes', icon: 'solar:restart-bold' },
  { value: 'gateways', label: 'Gateways', icon: 'solar:card-transfer-bold' },
  { value: 'withholdings', label: 'Withheld Funds', icon: 'solar:lock-bold' },
  { value: 'export', label: 'Export', icon: 'solar:export-bold' },
];

// ----------------------------------------------------------------------
// Commission Master — the platform's finance console. Each tab owns one
// slice of the money: revenue, escrow, rates, fees, payouts, refunds,
// gateways, withheld funds and accounting exports.
// ----------------------------------------------------------------------

export default function CommissionMasterView() {
  const tabs = useTabs('escrow');

  // Badges for the things waiting on a decision
  const pendingPayouts = getPayoutBatches().filter((batch) => batch.status === 'Awaiting approval').length;
  const pendingRefunds = getRefundRequests().filter((request) => request.status === 'Pending').length;
  const openDisputes = getDisputes().filter((dispute) => dispute.status === 'Open').length;

  const badgeFor = (value) => {
    if (value === 'payouts') return pendingPayouts;
    if (value === 'refunds') return pendingRefunds + openDisputes;
    return 0;
  };

  return (
    <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column' }}>
      <CustomBreadcrumbs
        heading="Commission Master"
        links={[{ name: 'Dashboard', href: paths.superAdminDashboard.root }, { name: 'Commission Master' }]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <Card sx={{ mb: 3 }}>
        <CustomTabs value={tabs.value} onChange={tabs.onChange} sx={{ px: 0, overflowX: 'auto' }}>
          {TABS.map((tab) => {
            const badge = badgeFor(tab.value);

            return (
              <Tab
                key={tab.value}
                value={tab.value}
                iconPosition="start"
                icon={<Iconify icon={tab.icon} width={20} />}
                label={
                  <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
                    {tab.label}
                    {badge > 0 && (
                      <Label variant="filled" color="warning">
                        {badge}
                      </Label>
                    )}
                  </Box>
                }
              />
            );
          })}
        </CustomTabs>
      </Card>

      {tabs.value === 'escrow' && <EscrowLedgerTab />}

      {tabs.value === 'commission' && <CommissionRulesTab />}

      {tabs.value === 'fees' && <FeesTaxTab />}

      {tabs.value === 'payouts' && <PayoutsTab />}

      {tabs.value === 'refunds' && <RefundsDisputesTab />}

      {tabs.value === 'gateways' && <GatewaysTab />}

      {tabs.value === 'withholdings' && <WithholdingsTab />}

      {tabs.value === 'export' && <FinanceExportTab />}
    </Box>
  );
}
