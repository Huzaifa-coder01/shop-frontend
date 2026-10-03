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

import { VERIFICATION_STATUS_COLOR } from '../../property-owners-view/property-owners-config';

// ----------------------------------------------------------------------

export function PropertyOwnerVerificationTab({ owner }) {
  const verification = owner?.verification || {};

  const identityDocuments = verification?.identityDocument ? [verification.identityDocument] : [];

  const ownershipDocuments = verification?.ownershipDocument ? [verification.ownershipDocument] : [];

  const allDocuments = [
    ...identityDocuments.map((doc) => ({
      ...doc,
      category: 'Identity',
      name: doc?.name || doc?.type || 'Identity Document',
    })),
    ...ownershipDocuments.map((doc) => ({
      ...doc,
      category: 'Ownership',
      name: doc?.name || doc?.type || 'Ownership Document',
    })),
  ];

  return (
    <Grid container spacing={3}>
      <Grid xs={12} md={4}>
        <Card>
          <CardHeader title="Verification Status" subheader="Current owner verification" />

          <Stack spacing={2} sx={{ p: 3 }}>
            <Box>
              <Box
                sx={{
                  typography: 'caption',
                  color: 'text.secondary',
                  mb: 0.5,
                }}
              >
                Status
              </Box>

              <Label variant="soft" color={VERIFICATION_STATUS_COLOR[verification?.status || owner?.verificationStatus || 'not_started'] || 'default'}>
                {formatStatus(verification?.status || owner?.verificationStatus)}
              </Label>
            </Box>

            <Info label="Legal Name" value={verification?.legalName || owner?.name || 'N/A'} />

            <Info label="Document Type" value={verification?.identityDocument?.type || 'N/A'} />

            <Info label="Document Number" value={verification?.identityDocument?.number || 'N/A'} />

            <Info label="Submitted" value={verification?.submittedAt || 'N/A'} />

            <Info label="Reviewed By" value={verification?.reviewedBy || 'Not reviewed'} />
          </Stack>
        </Card>
      </Grid>

      <Grid xs={12} md={8}>
        <Card>
          <CardHeader title="Identity & Ownership Documents" subheader={`${allDocuments.length} documents submitted`} />

          <Stack divider={<Divider />}>
            {allDocuments.length === 0 ? (
              <Box
                sx={{
                  p: 5,
                  textAlign: 'center',
                  color: 'text.disabled',
                }}
              >
                No verification documents submitted.
              </Box>
            ) : (
              allDocuments.map((document) => <DocumentRow key={document._id} document={document} />)
            )}
          </Stack>
        </Card>
      </Grid>
    </Grid>
  );
}

// ----------------------------------------------------------------------

function DocumentRow({ document }) {
  return (
    <Stack direction="row" spacing={2} alignItems="center" sx={{ p: 2.5 }}>
      <Box
        sx={{
          width: 44,
          height: 44,
          borderRadius: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'background.neutral',
        }}
      >
        <Iconify icon="solar:file-text-bold" width={24} />
      </Box>

      <Box sx={{ flex: 1 }}>
        <Box sx={{ typography: 'subtitle2' }}>{document.name || 'Document'}</Box>

        <Box
          sx={{
            typography: 'caption',
            color: 'text.secondary',
          }}
        >
          {document.category} • {document.type || 'Document'}
        </Box>
      </Box>

      <Label variant="soft" color={document.status === 'verified' ? 'success' : document.status === 'rejected' ? 'error' : 'warning'}>
        {formatStatus(document.status)}
      </Label>

      <Button size="small" variant="outlined" startIcon={<Iconify icon="solar:eye-bold" />}>
        View
      </Button>
    </Stack>
  );
}

DocumentRow.propTypes = {
  document: PropTypes.object.isRequired,
};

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

function formatStatus(value) {
  if (!value) return 'N/A';

  return value.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

PropertyOwnerVerificationTab.propTypes = {
  owner: PropTypes.object.isRequired,
};
