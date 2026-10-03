import PropTypes from 'prop-types';
import { useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Unstable_Grid2';

import { ActivityTimeline } from 'src/components/activity-timeline';
import { GroupMembersDialog } from 'src/components/custom-dialog';
import { FlagForReviewDialog } from 'src/components/flag-for-review/flag-for-review-dialog';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { useBoolean } from 'src/hooks/use-boolean';
import { fDisplayDate, fDisplayDateTime } from 'src/utils/format-time';

import { getBalanceLabel, getBookingStatusValue, getBookingTypeValue, getGroupByName, STATUS_COLOR } from '../bookings-config';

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

function WalletRow({ icon, label, provisioning }) {
  return (
    <Stack direction="row" spacing={1.5} alignItems="center" sx={{ py: 0.5 }}>
      <Iconify icon={icon} width={28} sx={{ opacity: provisioning.added ? 1 : 0.3 }} />
      <Box component="span" sx={{ typography: 'body2' }}>
        {label}: {provisioning.added ? `Added (${fDisplayDateTime(provisioning.addedAt)})` : 'Not Added'}
      </Box>
    </Stack>
  );
}

// ----------------------------------------------------------------------

export function BookingsDetailModal({ card, open, onClose }) {
  const membersDialog = useBoolean();
  const flagDialog = useBoolean();
  const [numberRevealed, setNumberRevealed] = useState(false);

  if (!card) return null;

  const bookingType = getBookingTypeValue(card);
  const bookingStatus = getBookingStatusValue(card);
  const isInstant = bookingStatus === 'instant';
  const canFreeze = card.status === 'Ready' || card.status === 'Active';

  const handleCopyId = () => {
    navigator.clipboard.writeText(card.id);
    toast.success('Card ID copied to clipboard');
  };

  const handleCopyNumber = () => {
    navigator.clipboard.writeText(card.cardNumber || card.maskedCardNumber || card.id);
    toast.success('Booking reference copied to clipboard');
  };

  const handleFreeze = () => toast.success(`${card.id} frozen`);
  const handleForceExpire = () => toast.success(`${card.id} force expired`);
  const handleCloseCard = () => toast.success(`${card.id} closed`);
  const handleFlagSubmit = (data) => toast.success(`${card.id} flagged for review — ${data.flagType}`);

  return (
    <>
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="md" scroll="paper" PaperProps={{ sx: { maxHeight: '90vh' } }}>
        <Box sx={{ px: 3, py: 2.5, borderBottom: (theme) => `1px solid ${theme.vars.palette.divider}` }}>
          <Stack direction="row" alignItems="flex-start" justifyContent="space-between">
            <Stack spacing={1}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography variant="h6">{card.id}</Typography>
                <Tooltip title="Copy ID">
                  <IconButton size="small" onClick={handleCopyId}>
                    <Iconify icon="solar:copy-bold" width={16} />
                  </IconButton>
                </Tooltip>
                <Label variant="soft" color={bookingType === 'stay' ? 'primary' : bookingType === 'car' ? 'success' : 'info'}>
                  {bookingType === 'combo' ? 'Combo' : bookingType === 'car' ? 'Car' : 'Stay'}
                </Label>
                <Label variant="filled" color={STATUS_COLOR[bookingStatus] || 'default'}>
                  {bookingStatus === 'instant' ? 'Instant' : 'Enquiry'}
                </Label>
              </Stack>
              <Stack direction="row" spacing={0.75} alignItems="center" flexWrap="wrap" sx={{ typography: 'body2', color: 'text.secondary' }}>
                <Box component="span">{card.customerName || card.groupName || 'Customer'}</Box>
                <Box component="span">· {card.maskedCardNumber || card.propertyName || card.carName || 'Booking'} ·</Box>
                <Box component="span">{card.city || 'Platform'} ·</Box>
                <Link component="button" type="button" variant="body2" underline="hover" sx={{ color: 'text.primary', cursor: 'pointer' }} onClick={membersDialog.onTrue}>
                  {card.customerEmail || card.groupName || 'Support Team'}
                </Link>
                {card.linkedTransactionTitle && <Box component="span">· {card.linkedTransactionTitle}</Box>}
              </Stack>
            </Stack>

            <IconButton onClick={onClose}>
              <Iconify icon="mingcute:close-line" />
            </IconButton>
          </Stack>

          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid xs={6} sm={4}>
              <Typography variant="caption" color="text.secondary">
                {getBalanceLabel(card)}
              </Typography>
              <Typography variant="h6">£{Number(card.balance ?? 0).toLocaleString()}</Typography>
            </Grid>
            <Grid xs={6} sm={4}>
              <Typography variant="caption" color="text.secondary">
                Issued
              </Typography>
              <Typography variant="subtitle1">{fDisplayDateTime(card.issuedAt)}</Typography>
            </Grid>
            <Grid xs={6} sm={4}>
              <Typography variant="caption" color="text.secondary">
                {card.closedAt ? 'Updated' : 'Status'}
              </Typography>
              <Typography variant="subtitle1">{card.closedAt ? fDisplayDateTime(card.closedAt) : bookingStatus === 'instant' ? 'Instant' : 'Enquiry'}</Typography>
            </Grid>
          </Grid>

          <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mt: 2 }}>
            {canFreeze && (
              <Button size="small" variant="outlined" color="info" startIcon={<Iconify icon="solar:snowflake-bold" />} onClick={handleFreeze}>
                Freeze Card
              </Button>
            )}
            {isInstant && canFreeze && (
              <Button size="small" variant="outlined" color="warning" startIcon={<Iconify icon="solar:close-circle-bold" />} onClick={handleForceExpire}>
                Force Expire
              </Button>
            )}
            {!isInstant && card.status === 'Active' && (
              <Button size="small" variant="outlined" color="error" startIcon={<Iconify icon="solar:card-remove-bold" />} onClick={handleCloseCard}>
                Close Card
              </Button>
            )}
            {/* <Button size="small" variant="outlined" color="inherit" startIcon={<Iconify icon="solar:flag-bold" />} onClick={flagDialog.onTrue}>
              Flag for Review
            </Button> */}
          </Stack>
        </Box>

        <DialogContent sx={{ p: 0 }}>
          <Scrollbar sx={{ maxHeight: '60vh' }}>
            <Stack spacing={3} sx={{ p: 3 }}>
              <SectionCard title="Booking Overview">
                <Stack spacing={1.5}>
                  <Box sx={{ typography: 'body2' }}>
                    <strong>Customer:</strong> {card.customerName || card.groupName}
                  </Box>
                  <Box sx={{ typography: 'body2' }}>
                    <strong>Reference:</strong> {card.linkedTransactionTitle || card.id}
                  </Box>
                  <Box sx={{ typography: 'body2' }}>
                    <strong>Dates:</strong>{' '}
                    {card.checkIn
                      ? `${fDisplayDate(card.checkIn)} → ${fDisplayDate(card.checkOut || card.checkIn)}`
                      : `${fDisplayDate(card.issuedAt)} → ${fDisplayDate(card.closedAt || card.issuedAt)}`}
                  </Box>
                  <Box sx={{ typography: 'body2' }}>
                    <strong>Location:</strong> {card.city || card.groupName}
                  </Box>
                  <Box sx={{ typography: 'body2' }}>
                    <strong>Owner response due:</strong> {card.ownerResponseDue ? fDisplayDateTime(card.ownerResponseDue) : 'N/A'}
                  </Box>
                  <Box sx={{ typography: 'body2' }}>
                    <strong>Refund policy:</strong> {card.refundPolicy?.label || 'Flexible / per policy'}
                  </Box>
                  <Box sx={{ typography: 'body2' }}>
                    <strong>Combo integrity:</strong> {card.comboIntegrity?.ok === false ? 'Mismatch detected' : 'Aligned'}
                  </Box>
                </Stack>
              </SectionCard>

              <Divider />

              <SectionCard title="Event Timeline">
                <ActivityTimeline
                  auditLog={card.auditLog || []}
                  dotColorKeywords={[
                    { match: /cancel|force|no-show|dispute|flagged/i, color: 'error' },
                    { match: /reschedule|modify|requested|review|owner response|enquiry/i, color: 'warning' },
                    { match: /confirmed|paid|completed|issued|booked|approved|created/i, color: 'success' },
                  ]}
                />
              </SectionCard>

              <Divider />

              <SectionCard title="Operational Flags">
                <Stack spacing={1}>
                  <Box sx={{ typography: 'body2', color: card.noShow ? 'error.main' : 'text.primary' }}>No-show: {card.noShow ? 'Flagged' : 'None'}</Box>
                  <Box sx={{ typography: 'body2', color: card.dispute ? 'error.main' : 'text.primary' }}>Dispute: {card.dispute ? 'Open dispute' : 'Clear'}</Box>
                  <Box sx={{ typography: 'body2', color: card.ownerResponsePending ? 'warning.main' : 'text.primary' }}>
                    Owner response pending: {card.ownerResponsePending ? 'Yes' : 'No'}
                  </Box>
                  <Box sx={{ typography: 'body2', color: card.comboIntegrity?.ok === false ? 'warning.main' : 'text.primary' }}>
                    Combo mismatch: {card.comboIntegrity?.ok === false ? `${card.comboIntegrity.message}` : 'No mismatch'}
                  </Box>
                </Stack>
              </SectionCard>

              <Divider />

              <SectionCard title="Support Team Notes">
                <Box sx={{ p: 2, borderRadius: 1.5, bgcolor: 'rgba(0,0,0,0.02)', border: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="body2" color="text.primary">
                    {card.supportNote || 'No internal notes for this booking.'}
                  </Typography>
                </Box>
              </SectionCard>

              <Divider />

              <SectionCard title="Wallet Provisioning">
                <WalletRow icon="logos:apple-pay" label="Apple Pay" provisioning={card.walletProvisioning?.applePay || { added: false, addedAt: null }} />
                <WalletRow icon="logos:google-pay" label="Google Pay" provisioning={card.walletProvisioning?.googlePay || { added: false, addedAt: null }} />
              </SectionCard>

              <Divider />

              <SectionCard title="Notifications Sent">
                {card.notificationsSent?.length ? (
                  <Stack spacing={1}>
                    {card.notificationsSent.map((notification) => (
                      <Stack key={`${notification.recipient}-${notification.timestamp}`} direction="row" spacing={1} alignItems="center" sx={{ typography: 'body2' }}>
                        <Typography variant="body2" sx={{ fontWeight: 'fontWeightMedium' }}>
                          {notification.type}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          → {notification.recipient} →
                        </Typography>
                        <Typography variant="caption" color="text.disabled">
                          {notification.deliveryStatus} · {fDisplayDateTime(notification.timestamp)}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    No notifications sent.
                  </Typography>
                )}
              </SectionCard>
            </Stack>
          </Scrollbar>
        </DialogContent>
      </Dialog>

      <GroupMembersDialog group={getGroupByName(card.groupName)} open={membersDialog.value} onClose={membersDialog.onFalse} />

      <FlagForReviewDialog open={flagDialog.value} onClose={flagDialog.onFalse} onSubmit={handleFlagSubmit} recordLabel={`${card.id} · ${card.maskedCardNumber || ''}`} />
    </>
  );
}

BookingsDetailModal.propTypes = {
  card: PropTypes.object,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};
