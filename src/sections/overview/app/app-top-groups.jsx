import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TableRow from '@mui/material/TableRow';
import { useTheme } from '@mui/material/styles';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import CardHeader from '@mui/material/CardHeader';

import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/paths';

import { fNumber } from 'src/utils/format-number';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { Chart, useChart } from 'src/components/chart';
import { GROUP_ICON_MAP } from 'src/sections/_active/groups-view/group-icon-options';

// ----------------------------------------------------------------------

export function AppTopGroups({ title, subheader, list, ...other }) {
  const theme = useTheme();
  const router = useRouter();

  const sparklineOptions = useChart({
    chart: { sparkline: { enabled: true } },
    colors: [theme.palette.info.main],
    stroke: { width: 2, curve: 'smooth' },
    tooltip: { enabled: false },
  });

  return (
    <Card sx={{ height: 1 }} {...other}>
      <CardHeader
        title={title}
        subheader={subheader}
        // action={<Chart type="line" series={[{ data: summary.createdTrend }]} options={sparklineOptions} width={100} height={40} sx={{ display: { xs: 'none', sm: 'block' } }} />}
        sx={{ mb: 1 }}
      />

      <Scrollbar>
        <Table sx={{ minWidth: 560 }}>
          <TableHead>
            <TableRow>
              <TableCell>Listing</TableCell>
              <TableCell align="right">Owner</TableCell>
              <TableCell align="right">Type</TableCell>
              <TableCell align="right">Bookings</TableCell>
              <TableCell align="right">Revenue</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {list.map((group) => {
              const groupIcon = GROUP_ICON_MAP[group.icon];

              return (
                <TableRow key={group._id} hover onClick={() => router.push(paths.adminDashboard.groups)} sx={{ cursor: 'pointer' }}>
                  <TableCell sx={{ whiteSpace: 'nowrap' }}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Avatar sx={{ width: 32, height: 32, bgcolor: group.accentColor || 'grey.500' }}>
                        {groupIcon ? <Box component="img" src={groupIcon.light} alt={groupIcon.label} sx={{ width: 16, height: 16 }} /> : group.name.charAt(0)}
                      </Avatar>
                      <Box component="span">{group.name}</Box>
                    </Stack>
                  </TableCell>
                  <TableCell align="right">{fNumber(group.members)}</TableCell>
                  <TableCell align="right">{fNumber(group.transactionCount)}</TableCell>
                  <TableCell align="right">{fNumber(group.bookings)}</TableCell>
                  <TableCell align="right">£{fNumber(group.totalVolume)}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Scrollbar>

      <Box sx={{ p: 2, textAlign: 'right' }}>
        <Button size="small" color="inherit" endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={16} />} onClick={() => router.push(paths.adminDashboard.groups)}>
          View all groups
        </Button>
      </Box>
    </Card>
  );
}
