import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';

import { Iconify } from 'src/components/iconify';
import { fDisplayDateTime } from 'src/utils/format-time';

// ----------------------------------------------------------------------

export function PropertyOwnerHistoryTab({ owner }) {
  const propertyHistory = (owner?.properties || []).flatMap((property) =>
    (property?.changeHistory || []).map((entry) => ({
      ...entry,
      action: `${property.title || 'Property'} updated`,
      description: `${entry.field || 'Details'} changed from ${entry.oldValue || 'N/A'} to ${entry.newValue || 'N/A'}`,
    }))
  );

  const adminNotes = (owner?.adminNotes || []).map((note) => ({
    _id: note._id,
    action: 'Admin note',
    description: note.text,
    performedBy: note.createdBy,
    date: note.createdAt,
  }));

  const history = [...propertyHistory, ...adminNotes];

  return (
    <Card>
      <CardHeader title="Change History" subheader="Administrative changes made to this owner and their listings" />

      <Stack divider={<Divider />}>
        {history.length === 0 ? (
          <Box
            sx={{
              py: 8,
              textAlign: 'center',
              color: 'text.disabled',
            }}
          >
            No administrative changes recorded.
          </Box>
        ) : (
          history.map((item) => <HistoryRow key={item._id} item={item} />)
        )}
      </Stack>
    </Card>
  );
}

// ----------------------------------------------------------------------

function HistoryRow({ item }) {
  return (
    <Stack direction="row" spacing={2} sx={{ p: 2.5 }}>
      <Box
        sx={{
          width: 42,
          height: 42,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'primary.lighter',
          color: 'primary.main',
          flexShrink: 0,
        }}
      >
        <Iconify icon="solar:history-bold" width={22} />
      </Box>

      <Box sx={{ flex: 1 }}>
        <Box sx={{ typography: 'subtitle2' }}>{item.action}</Box>

        <Box
          sx={{
            typography: 'body2',
            color: 'text.secondary',
            mt: 0.25,
          }}
        >
          {item.description}
        </Box>

        <Stack
          direction="row"
          spacing={2}
          sx={{
            mt: 0.75,
            typography: 'caption',
            color: 'text.disabled',
          }}
        >
          <span>Admin: {item.performedBy || 'N/A'}</span>

          <span>{item.date ? fDisplayDateTime(item.date) : 'N/A'}</span>
        </Stack>
      </Box>
    </Stack>
  );
}

HistoryRow.propTypes = {
  item: PropTypes.object.isRequired,
};

PropertyOwnerHistoryTab.propTypes = {
  owner: PropTypes.object.isRequired,
};
