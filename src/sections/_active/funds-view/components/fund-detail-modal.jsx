import PropTypes from 'prop-types';
import { useMemo } from 'react';

import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Unstable_Grid2';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { ActivityTimeline } from 'src/components/activity-timeline';
import { GroupMembersDialog } from 'src/components/custom-dialog';
import { FlagForReviewDialog } from 'src/components/flag-for-review/flag-for-review-dialog';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { EmptyContent } from 'src/components/empty-content';
import { TableHeadCustom } from 'src/components/table';
import { useBoolean } from 'src/hooks/use-boolean';
import { fDisplayDate, fDisplayDateTime } from 'src/utils/format-time';
import { MOCK_BOOKINGS } from 'src/sections/_active/bookings-view/mocks/mockBookings';

import { FUND_REQUEST_STATUS_COLOR, getGroupByName, getProgressPercent, getStillNeeded, MODE_COLOR, STATUS_COLOR } from '../funds-config';

// ----------------------------------------------------------------------

function SectionCard({ title, children }) {
  return (
    <Box>
      <Typography variant="subtitle1" sx={{ mb: 1.5 }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

const CONTRIBUTIONS_HEAD = [
  { id: 'name', label: 'Member' },
  { id: 'amount', label: 'Amount Contributed', align: 'right' },
  { id: 'timestamp', label: 'Contribution Date/Time' },
];

const REQUESTS_HEAD = [
  { id: 'requestedByName', label: 'Requested By' },
  { id: 'reason', label: 'Reason' },
  { id: 'amountRequested', label: 'Amount Requested', align: 'right' },
  { id: 'description', label: 'Description' },
  { id: 'status', label: 'Status' },
  { id: 'requestedAt', label: 'Requested Date' },
  { id: 'fulfilledAt', label: 'Fulfilled Date' },
];

const MEMBERS_HEAD = [
  { id: 'name', label: 'Member' },
  { id: 'role', label: 'Role' },
  { id: 'totalContributed', label: 'Total Contributed', align: 'right' },
];

// ----------------------------------------------------------------------

export function FundDetailModal({ fund, open, onClose }) {
  const membersDialog = useBoolean();
  const flagDialog = useBoolean();
  const [contributionsMostRecentFirst, requestsMostRecentFirst] = useMemo(() => {
    if (!fund) return [[], []];
    return [[...fund.contributions].reverse(), [...fund.fundRequests].reverse()];
  }, [fund]);

  if (!fund) return null;

  const progress = getProgressPercent(fund);
  const stillNeeded = getStillNeeded(fund);
  const linkedCard = fund.linkedCardId ? MOCK_BOOKINGS.find((card) => card.id === fund.linkedCardId) : null;

  const handleCopyId = () => {
    navigator.clipboard.writeText(fund.id);
    toast.success('Fund ID copied to clipboard');
  };

  const handleMarkCompleted = () => toast.success(`${fund.id} marked Completed`);
  const handleCancelFund = () => toast.success(`${fund.id} cancelled`);
  const handleFlagSubmit = (data) => toast.success(`${fund.id} flagged for review — ${data.flagType}`);

  return (
    <>
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="md" scroll="paper" PaperProps={{ sx: { maxHeight: '90vh' } }}>
        <Box sx={{ px: 3, py: 2.5, borderBottom: (theme) => `1px solid ${theme.vars.palette.divider}` }}>
          <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
            <Stack spacing={1}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography variant="h6">{fund.id}</Typography>
                <Tooltip title="Copy ID">
                  <IconButton size="small" onClick={handleCopyId}>
                    <Iconify icon="solar:copy-bold" width={16} />
                  </IconButton>
                </Tooltip>
                <Label variant="filled" color={STATUS_COLOR[fund.status] || 'default'}>
                  {fund.status}
                </Label>
                <Label variant="soft" color={MODE_COLOR[fund.mode] || 'default'}>
                  {fund.mode}
                </Label>
              </Stack>
              <Typography variant="body2" color="text.secondary">
                {fund.name} ·{' '}
                <Link component="button" type="button" variant="body2" underline="hover" sx={{ color: 'text.primary', cursor: 'pointer' }} onClick={membersDialog.onTrue}>
                  {fund.groupName}
                </Link>{' '}
                · Created {fDisplayDate(fund.createdAt)}
                {linkedCard ? ` · Card ${linkedCard.maskedCardNumber}` : ''}
              </Typography>
            </Stack>

            <IconButton onClick={onClose}>
              <Iconify icon="mingcute:close-line" />
            </IconButton>
          </Stack>

          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid xs={6} sm={2.4}>
              <Typography variant="caption" color="text.secondary">
                Goal Amount
              </Typography>
              <Typography variant="h6">£{fund.goalAmount.toLocaleString()}</Typography>
            </Grid>
            <Grid xs={6} sm={2.4}>
              <Typography variant="caption" color="text.secondary">
                Current Amount
              </Typography>
              <Typography variant="h6">£{fund.currentAmount.toLocaleString()}</Typography>
            </Grid>
            <Grid xs={6} sm={2.4}>
              <Typography variant="caption" color="text.secondary">
                Active Balance
              </Typography>
              <Typography variant="h6">£{fund.activeBalance.toLocaleString()}</Typography>
            </Grid>
            <Grid xs={6} sm={2.4}>
              <Typography variant="caption" color="text.secondary">
                Still Needed
              </Typography>
              <Typography variant="h6">£{stillNeeded.toLocaleString()}</Typography>
            </Grid>
            <Grid xs={6} sm={2.4}>
              <Typography variant="caption" color="text.secondary">
                % Progress
              </Typography>
              <Typography variant="h6">{progress}%</Typography>
            </Grid>
          </Grid>

          <LinearProgress variant="determinate" value={progress} color={progress >= 100 ? 'success' : 'warning'} sx={{ height: 8, borderRadius: 1, mt: 1.5 }} />

          <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mt: 2 }}>
            {fund.status === 'Active' && progress >= 100 && (
              <Button size="small" variant="outlined" color="success" startIcon={<Iconify icon="solar:check-circle-bold" />} onClick={handleMarkCompleted}>
                Mark Completed
              </Button>
            )}
            {fund.status === 'Active' && (
              <Button size="small" variant="outlined" color="error" startIcon={<Iconify icon="solar:close-circle-bold" />} onClick={handleCancelFund}>
                Cancel Fund
              </Button>
            )}
            <Button size="small" variant="outlined" color="inherit" startIcon={<Iconify icon="solar:flag-bold" />} onClick={flagDialog.onTrue}>
              Flag for Review
            </Button>
          </Stack>
        </Box>

        <DialogContent sx={{ p: 0 }}>
          <Scrollbar sx={{ maxHeight: '60vh' }}>
            <Stack spacing={3} sx={{ p: 3 }}>
              <SectionCard title="Contributions">
                {fund.contributions.length ? (
                  <Box sx={{ overflowX: 'auto' }}>
                    <Table size="small" sx={{ minWidth: 480 }}>
                      <TableHeadCustom headLabel={CONTRIBUTIONS_HEAD} rowCount={contributionsMostRecentFirst.length} />

                      <TableBody>
                        {contributionsMostRecentFirst.map((entry, index) => (
                          <TableRow key={`${entry.userId}-${entry.timestamp}-${index}`}>
                            <TableCell sx={{ whiteSpace: 'nowrap' }}>
                              <Stack direction="row" spacing={1.5} alignItems="center">
                                <Avatar alt={entry.name} src={entry.avatarUrl} sx={{ width: 32, height: 32, fontSize: 14 }}>
                                  {entry.name.charAt(0)}
                                </Avatar>
                                <Box component="span" sx={{ typography: 'subtitle2' }}>
                                  {entry.name}
                                </Box>
                              </Stack>
                            </TableCell>

                            <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                              £{entry.amount.toLocaleString()}
                            </TableCell>

                            <TableCell sx={{ whiteSpace: 'nowrap' }}>{fDisplayDateTime(entry.timestamp)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </Box>
                ) : (
                  <EmptyContent filled title="No contributions yet" sx={{ py: 4 }} />
                )}
              </SectionCard>

              <Divider />

              <SectionCard title="Fund Requests">
                {fund.fundRequests.length ? (
                  <Box sx={{ overflowX: 'auto' }}>
                    <Table size="small" sx={{ minWidth: 720 }}>
                      <TableHeadCustom headLabel={REQUESTS_HEAD} rowCount={requestsMostRecentFirst.length} />

                      <TableBody>
                        {requestsMostRecentFirst.map((request) => (
                          <TableRow key={request.id}>
                            <TableCell sx={{ whiteSpace: 'nowrap' }}>{request.requestedByName}</TableCell>
                            <TableCell sx={{ whiteSpace: 'nowrap' }}>{request.reason}</TableCell>
                            <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                              £{request.amountRequested.toLocaleString()}
                            </TableCell>
                            <TableCell sx={{ maxWidth: 220 }}>{request.description}</TableCell>
                            <TableCell>
                              <Label variant="soft" color={FUND_REQUEST_STATUS_COLOR[request.status] || 'default'}>
                                {request.status}
                              </Label>
                            </TableCell>
                            <TableCell sx={{ whiteSpace: 'nowrap' }}>{fDisplayDateTime(request.requestedAt)}</TableCell>
                            <TableCell sx={{ whiteSpace: 'nowrap' }}>{request.fulfilledAt ? fDisplayDateTime(request.fulfilledAt) : '—'}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </Box>
                ) : (
                  <EmptyContent filled title="No fund requests" sx={{ py: 4 }} />
                )}
              </SectionCard>

              <Divider />

              {/* <SectionCard title="Members / Contributors Overview">
                <Box sx={{ overflowX: 'auto' }}>
                  <Table size="small" sx={{ minWidth: 480 }}>
                    <TableHeadCustom headLabel={MEMBERS_HEAD} rowCount={fund.members.length} />

                    <TableBody>
                      {fund.members.map((memberItem) => (
                        <TableRow key={memberItem.userId}>
                          <TableCell sx={{ whiteSpace: 'nowrap' }}>
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Avatar alt={memberItem.name} src={memberItem.avatarUrl}>
                                {memberItem.name.charAt(0)}
                              </Avatar>
                              <Box component="span" sx={{ typography: 'subtitle2' }}>
                                {memberItem.name}
                              </Box>
                            </Stack>
                          </TableCell>

                          <TableCell sx={{ whiteSpace: 'nowrap' }}>
                            <Label variant="soft" color={memberItem.role === 'Admin' ? 'primary' : 'default'}>
                              {memberItem.role}
                            </Label>
                          </TableCell>

                          <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                            £{memberItem.totalContributed.toLocaleString()}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </Box>
              </SectionCard> */}

              {/* <Divider /> */}

              <SectionCard title="Activity Timeline">
                <ActivityTimeline auditLog={fund.auditLog} />
              </SectionCard>
            </Stack>
          </Scrollbar>
        </DialogContent>
      </Dialog>

      <GroupMembersDialog group={getGroupByName(fund.groupName)} open={membersDialog.value} onClose={membersDialog.onFalse} />

      <FlagForReviewDialog open={flagDialog.value} onClose={flagDialog.onFalse} onSubmit={handleFlagSubmit} recordLabel={`${fund.id} · ${fund.name}`} />
    </>
  );
}

FundDetailModal.propTypes = {
  fund: PropTypes.object,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};
