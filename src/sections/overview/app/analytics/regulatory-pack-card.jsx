import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { fDate } from 'src/utils/format-time';

import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';

import { AppModuleLink } from '../app-module-link';
import { REGULATORY_PACKS } from '../mocks/mock-analytics';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'jurisdiction', label: 'Jurisdiction', minWidth: 200 },
  { id: 'authority', label: 'Authority', minWidth: 110 },
  { id: 'filings', label: 'Filings in the pack', minWidth: 320 },
  { id: 'period', label: 'Period', minWidth: 110 },
  { id: 'due', label: 'Next due', minWidth: 150 },
  { id: 'status', label: 'Status', minWidth: 120 },
];

const daysUntil = (iso) => Math.ceil((new Date(iso).getTime() - Date.now()) / (24 * 60 * 60 * 1000));

// Anything inside a fortnight wants attention now
const URGENT_DAYS = 14;

export function RegulatoryPackCard({ sx, ...other }) {
  const due = REGULATORY_PACKS.filter((pack) => daysUntil(pack.dueAt) <= URGENT_DAYS).length;

  return (
    <Card sx={{ height: 1, ...sx }} {...other}>
      <CardHeader
        title="Regulatory Reporting"
        subheader={due ? `${due} jurisdiction${due === 1 ? '' : 's'} filing within ${URGENT_DAYS} days` : 'Nothing due in the next fortnight'}
        action={<AppModuleLink href={paths.superAdminDashboard.complianceRisk} label="Compliance & Risk" />}
      />

      <Scrollbar sx={{ mt: 1, maxHeight: 7 * 62 + 56 }}>
        <Table stickyHeader size="small" sx={{ minWidth: 1000 }}>
          <TableHeadCustom headLabel={TABLE_HEAD} />

          <TableBody>
            {[...REGULATORY_PACKS]
              .sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt))
              .map((pack) => {
                const days = daysUntil(pack.dueAt);
                const urgent = days <= URGENT_DAYS;

                return (
                  <TableRow key={pack.id} hover>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Label variant="soft" color="default">
                          {pack.code}
                        </Label>
                        <Typography variant="subtitle2">{pack.jurisdiction}</Typography>
                      </Stack>
                    </TableCell>

                    <TableCell>{pack.authority}</TableCell>

                    <TableCell>
                      <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                        {pack.filings.map((filing) => (
                          <Label key={filing} variant="soft" color="info">
                            {filing}
                          </Label>
                        ))}
                      </Stack>
                    </TableCell>

                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {pack.period}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Tooltip title={`Last filed ${fDate(pack.lastFiledAt)}`}>
                        <Box>
                          <Typography variant="body2" color={urgent ? 'warning.main' : 'text.primary'}>
                            {fDate(pack.dueAt)}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            in {days} days
                          </Typography>
                        </Box>
                      </Tooltip>
                    </TableCell>

                    <TableCell>
                      <Label variant="soft" color={pack.status === 'Due' ? 'warning' : 'success'}>
                        {pack.status}
                      </Label>
                    </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </Scrollbar>
    </Card>
  );
}
