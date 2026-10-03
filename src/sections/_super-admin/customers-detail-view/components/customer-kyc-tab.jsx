import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Grid from '@mui/material/Unstable_Grid2';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { EmptyContent } from 'src/components/empty-content';
import { TableHeadCustom, TableNoData } from 'src/components/table';
import { fDisplayDate, fDisplayDateTime } from 'src/utils/format-time';

import { KYC_STATUS_COLOR } from '../../customers-view/customer-config';

// ----------------------------------------------------------------------

const DOCUMENT_STATUS_COLOR = {
  verified: 'success',
  pending: 'warning',
  rejected: 'error',
};

const DOCUMENTS_HEAD = [
  {
    id: 'type',
    label: 'Document Type',
  },
  {
    id: 'name',
    label: 'Document',
  },
  {
    id: 'status',
    label: 'Status',
  },
  {
    id: 'uploadedAt',
    label: 'Uploaded',
  },
  {
    id: 'action',
    label: '',
    width: 60,
  },
];

// ----------------------------------------------------------------------

function Row({ label, value }) {
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
      <Box
        sx={{
          color: 'text.secondary',
          typography: 'body2',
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

Row.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.node,
};

// ----------------------------------------------------------------------

export function CustomerKycTab({ user }) {
  const identity = user?.identity;

  if (!identity) {
    return <EmptyContent filled title="No identity verification record" sx={{ py: 10 }} />;
  }

  const kycStatus = user?.kycStatus || 'not_started';

  const canReview = kycStatus === 'pending';

  const canRetrigger = kycStatus === 'verified' || kycStatus === 'rejected' || kycStatus === 'not_started';

  const handleApprove = () => {
    toast.success(`KYC approved for ${user.name}`);
  };

  const handleReject = () => {
    toast.success(`KYC rejected for ${user.name}`);
  };

  const handleRetrigger = () => {
    toast.success(`Re-triggered KYC verification for ${user.name}`);
  };

  const handleDownloadDocument = (doc) => {
    toast(`Download of ${doc.type} coming soon`);
  };

  const reviewedValue = identity.reviewedAt ? `${identity.reviewedBy || 'Admin'} · ${fDisplayDateTime(identity.reviewedAt)}` : 'Awaiting review';

  return (
    <Grid container spacing={3}>
      <Grid xs={12} md={5}>
        <Stack spacing={3}>
          <Card>
            <CardHeader
              title="Verification Status"
              action={
                <Label variant="soft" color={KYC_STATUS_COLOR[kycStatus] || 'default'}>
                  {kycStatus}
                </Label>
              }
            />

            <Stack spacing={2} sx={{ p: 3 }}>
              <Row
                label="Status"
                value={
                  <Label variant="soft" color={KYC_STATUS_COLOR[kycStatus] || 'default'}>
                    {kycStatus}
                  </Label>
                }
              />

              <Row label="Submitted" value={identity.submittedAt ? fDisplayDateTime(identity.submittedAt) : 'N/A'} />

              <Row label="Reviewed" value={reviewedValue} />

              {identity.rejectionReason && (
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 1,
                    bgcolor: 'error.lighter',
                    color: 'error.darker',
                    typography: 'body2',
                  }}
                >
                  <strong>Rejection Reason:</strong> {identity.rejectionReason}
                </Box>
              )}

              <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ pt: 1 }}>
                {canReview && (
                  <>
                    <Button size="small" variant="outlined" color="success" startIcon={<Iconify icon="solar:check-circle-bold" />} onClick={handleApprove}>
                      Approve
                    </Button>

                    <Button size="small" variant="outlined" color="error" startIcon={<Iconify icon="solar:close-circle-bold" />} onClick={handleReject}>
                      Reject
                    </Button>
                  </>
                )}

                {canRetrigger && (
                  <Button size="small" variant="outlined" color="inherit" startIcon={<Iconify icon="solar:refresh-bold" />} onClick={handleRetrigger}>
                    Re-trigger Verification
                  </Button>
                )}
              </Stack>
            </Stack>
          </Card>

          <Card>
            <CardHeader title="Personal Information" subheader="Information submitted for identity verification" />

            <Stack spacing={2} sx={{ p: 3 }}>
              <Row label="Legal Name" value={identity.legalName || 'N/A'} />

              <Row label="Date of Birth" value={identity.dateOfBirth ? fDisplayDate(identity.dateOfBirth) : 'N/A'} />

              <Row label="Nationality" value={identity.nationality || 'N/A'} />

              <Row label="Document Type" value={identity.documentType || 'N/A'} />

              <Row label="Document Number" value={identity.documentNumber || 'N/A'} />

              <Row label="Submitted At" value={identity.submittedAt ? fDisplayDateTime(identity.submittedAt) : 'N/A'} />

              <Row label="Reviewed By" value={identity.reviewedBy || 'N/A'} />
            </Stack>
          </Card>
        </Stack>
      </Grid>

      <Grid xs={12} md={7}>
        <Card>
          <CardHeader title="Submitted Documents" subheader={`${identity.documents?.length || 0} document(s) submitted`} />

          <Scrollbar sx={{ mt: 2 }}>
            <Table sx={{ minWidth: 620 }}>
              <TableHeadCustom headLabel={DOCUMENTS_HEAD} rowCount={identity.documents?.length || 0} />

              <TableBody>
                {(identity.documents || []).map((doc, index) => (
                  <TableRow key={`${doc._id || doc.type}-${index}`} hover>
                    <TableCell
                      sx={{
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {doc.type}
                    </TableCell>

                    <TableCell>
                      <Box
                        sx={{
                          maxWidth: 180,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {doc.name || 'N/A'}
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Label variant="soft" color={DOCUMENT_STATUS_COLOR[doc.status] || 'default'}>
                        {doc.status || 'N/A'}
                      </Label>
                    </TableCell>

                    <TableCell
                      sx={{
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {doc.uploadedAt ? fDisplayDateTime(doc.uploadedAt) : 'N/A'}
                    </TableCell>

                    <TableCell align="right">
                      <Tooltip title="Download">
                        <IconButton size="small" onClick={() => handleDownloadDocument(doc)}>
                          <Iconify icon="solar:download-minimalistic-bold" width={18} />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}

                <TableNoData notFound={(identity.documents?.length || 0) === 0} />
              </TableBody>
            </Table>
          </Scrollbar>
        </Card>
      </Grid>
    </Grid>
  );
}

CustomerKycTab.propTypes = {
  user: PropTypes.object,
};
