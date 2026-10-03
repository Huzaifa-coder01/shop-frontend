import { useState } from 'react';
import PropTypes from 'prop-types';

import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { useBoolean } from 'src/hooks/use-boolean';
import { fDisplayDate, fDisplayDateTime } from 'src/utils/format-time';

import { DOCUMENT_STATUS_COLOR, DRIVER_ONLINE_STATUS_COLOR, DRIVER_STATUS_COLOR } from '../../drivers-view/drivers-config';

import { DRIVER_STATUS } from '../../drivers-view/mocks/mock-data';

import { DRIVER_STATUS_DIALOG_OPTIONS, DriversStatusDialog } from './drivers-status-dialog';

// ----------------------------------------------------------------------

export function DriversRosterTab({ owner }) {
  const [drivers, setDrivers] = useState(owner?.drivers || []);

  const statusDialog = useBoolean();

  const [selectedDriver, setSelectedDriver] = useState(null);

  // --------------------------------------------------------------------
  // SUSPEND / REINSTATE
  // --------------------------------------------------------------------

  const handleOpenStatusDialog = (driver) => {
    setSelectedDriver(driver);
    statusDialog.onTrue();
  };

  const handleSaveStatus = (status, reason) => {
    if (!selectedDriver) {
      return;
    }

    setDrivers((current) =>
      current.map((driver) =>
        driver._id === selectedDriver._id
          ? {
              ...driver,
              status,
              onlineStatus: status === DRIVER_STATUS.ACTIVE ? driver.onlineStatus : 'offline',
              suspension:
                status === DRIVER_STATUS.SUSPENDED
                  ? {
                      reason: reason || 'Suspended by an admin',
                      suspendedAt: new Date().toISOString(),
                      suspendedBy: 'Operations Admin',
                      reviewAt: null,
                    }
                  : null,
            }
          : driver
      )
    );
  };

  // --------------------------------------------------------------------
  // QUICK APPROVAL
  // --------------------------------------------------------------------

  const handleApprove = (driverId) => {
    setDrivers((current) =>
      current.map((driver) =>
        driver._id === driverId
          ? {
              ...driver,
              status: DRIVER_STATUS.ACTIVE,
              approval: {
                ...driver.approval,
                status: 'approved',
                reviewedAt: new Date().toISOString(),
                reviewedBy: 'Driver Compliance Admin',
                rejectionReason: null,
              },
            }
          : driver
      )
    );
  };

  // --------------------------------------------------------------------
  // SUMMARY
  // --------------------------------------------------------------------

  const pending = drivers.filter((driver) => driver.status === DRIVER_STATUS.PENDING);

  const approved = drivers.filter((driver) => driver.status === DRIVER_STATUS.ACTIVE);

  const suspended = drivers.filter((driver) => driver.status === DRIVER_STATUS.SUSPENDED);

  return (
    <Stack spacing={3}>
      {/* ============================================================ */}
      {/* SUMMARY */}
      {/* ============================================================ */}

      <Grid container spacing={3}>
        <Grid xs={12} sm={6} md={3}>
          <SummaryTile label="Total Drivers" value={drivers.length} icon="solar:users-group-rounded-bold" color="primary" />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <SummaryTile label="Approved" value={approved.length} icon="solar:check-circle-bold" color="success" />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <SummaryTile label="Pending Approval" value={pending.length} icon="solar:clipboard-check-bold" color="warning" />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <SummaryTile label="Suspended" value={suspended.length} icon="solar:pause-circle-bold" color="error" />
        </Grid>
      </Grid> senior booking let menagment or booking view stake under with the filters looking detail

      <Card>
        <CardHeader
          title="Driver Approval & Status"
          subheader="Verify the licence, background check and profile photo, then approve, suspend or reinstate the driver."
        />

        <Stack divider={<Divider />}>
          {drivers.length === 0 ? (
            <Box
              sx={{
                py: 8,
                textAlign: 'center',
                color: 'text.disabled',
              }}
            >
              No drivers on this account.
            </Box>
          ) : (
            drivers.map((driver) => <DriverBlock key={driver._id} driver={driver} onApprove={handleApprove} onOpenStatusDialog={handleOpenStatusDialog} />)
          )}
        </Stack>
      </Card>

      <DriversStatusDialog
        open={statusDialog.value}
        status={selectedDriver?.status}
        onClose={statusDialog.onFalse}
        onSave={handleSaveStatus}
        title="Update Driver Status"
        description={`Suspend or reinstate ${selectedDriver?.name || 'this driver'}.`}
        options={DRIVER_STATUS_DIALOG_OPTIONS}
        showReason
      />
    </Stack>
  );
}

// ----------------------------------------------------------------------

function DriverBlock({ driver, onApprove, onOpenStatusDialog }) {
  const approval = driver?.approval || {};

  const licence = approval.licence || {};

  const background = approval.background || {};

  const photo = approval.photo || {};

  return (
    <Box sx={{ p: 2.5 }}>
      <Grid container spacing={3}>
        {/* DRIVER */}

        <Grid xs={12} md={4}>
          <Stack direction="row" spacing={2} alignItems="flex-start">
            <Avatar
              alt={driver?.name}
              src={driver?.avatar}
              sx={{
                width: 56,
                height: 56,
              }}
            >
              {driver?.name?.charAt(0)}
            </Avatar>

            <Box sx={{ minWidth: 0 }}>
              <Box sx={{ typography: 'subtitle1' }}>{driver?.name}</Box>

              <Box
                sx={{
                  typography: 'caption',
                  color: 'text.secondary',
                }}
              >
                {driver?.email}
              </Box>

              <Box
                sx={{
                  typography: 'caption',
                  color: 'text.secondary',
                  display: 'block',
                }}
              >
                {driver?.phone}
              </Box>

              <Stack direction="row" spacing={0.5} sx={{ mt: 1 }} flexWrap="wrap" rowGap={0.5}>
                <Label variant="soft" color={DRIVER_STATUS_COLOR[driver?.status] || 'default'}>
                  {formatStatus(driver?.status)}
                </Label>

                <Label variant="soft" color={DRIVER_ONLINE_STATUS_COLOR[driver?.onlineStatus] || 'default'}>
                  {formatStatus(driver?.onlineStatus)}
                </Label>
              </Stack>

              <Box
                sx={{
                  mt: 1,
                  typography: 'caption',
                  color: 'text.disabled',
                }}
              >
                Joined {driver?.joinedAt ? fDisplayDate(driver.joinedAt) : 'N/A'} · {(driver?.performance?.totalTrips || 0).toLocaleString('en-GB')} trips
              </Box>
            </Box>
          </Stack>

          {driver?.suspension && (
            <Box
              sx={{
                mt: 2,
                p: 1.5,
                borderRadius: 1,
                bgcolor: 'warning.lighter',
                color: 'warning.dark',
                typography: 'caption',
              }}
            >
              {driver.suspension.reason}
              {driver.suspension.suspendedAt ? ` · suspended ${fDisplayDate(driver.suspension.suspendedAt)}` : ''}
              {driver.suspension.reviewAt ? ` · review ${fDisplayDate(driver.suspension.reviewAt)}` : ''}
            </Box>
          )}
        </Grid>

        {/* APPROVAL CHECKS */}

        <Grid xs={12} md={5}>
          <Stack spacing={1.5}>
            <CheckRow
              icon="solar:card-bold"
              title="Driving Licence"
              status={licence.status}
              primary={licence.number || 'Not provided'}
              secondary={`${licence.class || 'Unknown class'}${licence.expiresAt ? ` · expires ${fDisplayDate(licence.expiresAt)}` : ''}`}
            />

            <CheckRow
              icon="solar:shield-user-bold"
              title="Background Check"
              status={background.status}
              primary={background.provider || 'Not started'}
              secondary={`${background.result || 'No result'}${background.checkedAt ? ` · ${fDisplayDate(background.checkedAt)}` : ''}`}
            />

            <CheckRow icon="solar:camera-bold" title="Profile Photo" status={photo.status} primary={photo.note || 'Awaiting review'} secondary={photo.uploadedAt ? `Uploaded ${fDisplayDate(photo.uploadedAt)}` : 'Not uploaded'} avatar={photo.url} />
          </Stack>

          {approval.rejectionReason && (
            <Box
              sx={{
                mt: 1.5,
                p: 1.5,
                borderRadius: 1,
                bgcolor: 'error.lighter',
                color: 'error.dark',
                typography: 'caption',
              }}
            >
              {approval.rejectionReason}
            </Box>
          )}
        </Grid>

        {/* DOCUMENTS + ACTIONS */}

        <Grid xs={12} md={3}>
          <Box
            sx={{
              typography: 'caption',
              color: 'text.secondary',
              mb: 1,
            }}
          >
            Submitted documents
          </Box>

          <Stack spacing={0.75}>
            {(approval.documents || []).map((document) => (
              <Stack key={document._id} direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                <Box
                  sx={{
                    typography: 'caption',
                    minWidth: 0,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {document.name}
                </Box>

                <Label variant="soft" color={DOCUMENT_STATUS_COLOR[document.status] || 'default'}>
                  {formatStatus(document.status)}
                </Label>
              </Stack>
            ))}

            {(approval.documents || []).length === 0 && (
              <Box
                sx={{
                  typography: 'caption',
                  color: 'text.disabled',
                }}
              >
                No documents submitted.
              </Box>
            )}
          </Stack>

          <Stack direction="row" spacing={0.75} flexWrap="wrap" rowGap={0.75} sx={{ mt: 2 }}>
            {driver?.status === DRIVER_STATUS.PENDING && (
              <Button size="small" variant="contained" color="success" onClick={() => onApprove(driver._id)} startIcon={<Iconify icon="solar:check-circle-bold" />}>
                Approve
              </Button>
            )}

            <Button size="small" variant="outlined" color="inherit" onClick={() => onOpenStatusDialog(driver)} startIcon={<Iconify icon="solar:shield-warning-bold" />}>
              {driver?.status === DRIVER_STATUS.SUSPENDED ? 'Reinstate' : 'Suspend'}
            </Button>
          </Stack>

          <Box
            sx={{
              mt: 1.5,
              typography: 'caption',
              color: 'text.disabled',
            }}
          >
            {approval.reviewedAt ? `Reviewed ${fDisplayDateTime(approval.reviewedAt)} by ${approval.reviewedBy}` : 'Awaiting first review'}
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}

DriverBlock.propTypes = {
  driver: PropTypes.object.isRequired,
  onApprove: PropTypes.func.isRequired,
  onOpenStatusDialog: PropTypes.func.isRequired,
};

// ----------------------------------------------------------------------

function CheckRow({ icon, title, status, primary, secondary, avatar }) {
  return (
    <Stack direction="row" spacing={1.5} alignItems="center">
      {avatar ? (
        <Avatar
          src={avatar}
          sx={{
            width: 40,
            height: 40,
            flexShrink: 0,
          }}
        />
      ) : (
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'background.neutral',
            color: 'text.secondary',
            flexShrink: 0,
          }}
        >
          <Iconify icon={icon} width={22} />
        </Box>
      )}

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ typography: 'subtitle2' }}>{title}</Box>

        <Box
          sx={{
            typography: 'caption',
            color: 'text.secondary',
          }}
        >
          {primary}
        </Box>

        <Box
          sx={{
            typography: 'caption',
            color: 'text.disabled',
            display: 'block',
          }}
        >
          {secondary}
        </Box>
      </Box>

      <Label variant="soft" color={DOCUMENT_STATUS_COLOR[status] || 'default'}>
        {formatStatus(status)}
      </Label>
    </Stack>
  );
}

CheckRow.propTypes = {
  icon: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  status: PropTypes.string,
  primary: PropTypes.node,
  secondary: PropTypes.node,
  avatar: PropTypes.string,
};

// ----------------------------------------------------------------------

function SummaryTile({ label, value, icon, color }) {
  return (
    <Card sx={{ p: 2.5, height: '100%' }}>
      <Stack direction="row" spacing={2} alignItems="center">
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: 1.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: `${color}.lighter`,
            color: `${color}.main`,
            flexShrink: 0,
          }}
        >
          <Iconify icon={icon} width={24} />
        </Box>

        <Box>
          <Box
            sx={{
              typography: 'caption',
              color: 'text.secondary',
            }}
          >
            {label}
          </Box>

          <Box sx={{ typography: 'h5' }}>{value}</Box>
        </Box>
      </Stack>
    </Card>
  );
}

SummaryTile.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.node,
  icon: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
};

// ----------------------------------------------------------------------

function formatStatus(value) {
  if (!value) return 'N/A';

  return value.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

DriversRosterTab.propTypes = {
  owner: PropTypes.object.isRequired,
};
