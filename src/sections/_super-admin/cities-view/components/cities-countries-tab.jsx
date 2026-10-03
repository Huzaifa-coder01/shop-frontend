import PropTypes from 'prop-types';
import { useMemo } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

import { fDisplayDate } from 'src/utils/format-time';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { FlagIcon, Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';

import { COUNTRY_TABLE_HEAD, STATUS_COLOR, fPct } from '../cities-config';

// ----------------------------------------------------------------------

export function CitiesCountriesTab({ countries, cities, onAddCountry, onEditCountry, onToggleCountry }) {
  const cityCounts = useMemo(() => {
    const counts = {};

    cities.forEach((city) => {
      const entry = counts[city.countryId] || { total: 0, live: 0 };
      entry.total += 1;
      if (city.status === 'Live') entry.live += 1;
      counts[city.countryId] = entry;
    });

    return counts;
  }, [cities]);

  return (
    <Card>
      <CardHeader
        title="Countries"
        subheader="Pausing a country pauses every city inside it"
        action={
          <Button variant="contained" startIcon={<Iconify icon="mingcute:add-line" />} onClick={onAddCountry}>
            Add Country
          </Button>
        }
        sx={{ mb: 1 }}
      />

      <Scrollbar>
        <Table sx={{ minWidth: 1100 }}>
          <TableHeadCustom headLabel={COUNTRY_TABLE_HEAD} rowCount={countries.length} />

          <TableBody>
            {countries.map((country) => {
              const counts = cityCounts[country.id] || { total: 0, live: 0 };
              const isPaused = country.status === 'Paused';

              const actions = [
                { key: 'edit', icon: 'solar:pen-bold', tooltip: 'Edit country', onClick: () => onEditCountry(country) },
                {
                  key: 'toggle',
                  icon: isPaused ? 'solar:play-circle-bold' : 'solar:pause-circle-bold',
                  tooltip: isPaused ? 'Resume country' : 'Pause country',
                  color: isPaused ? 'success' : 'warning',
                  onClick: () => onToggleCountry(country),
                },
              ];

              return (
                <TableRow key={country.id} hover>
                  <TableCell>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <FlagIcon code={country.code} />

                      <Box>
                        <Box sx={{ typography: 'subtitle2' }}>{country.name}</Box>
                        <Box sx={{ typography: 'caption', color: 'text.secondary' }}>{country.notes}</Box>
                      </Box>
                    </Stack>
                  </TableCell>

                  <TableCell>
                    <Label variant="soft" color={STATUS_COLOR[country.status] || 'default'}>
                      {country.status}
                    </Label>
                  </TableCell>

                  <TableCell sx={{ whiteSpace: 'nowrap' }}>
                    <Box sx={{ typography: 'body2' }}>
                      {counts.live} live / {counts.total}
                    </Box>
                  </TableCell>

                  <TableCell sx={{ whiteSpace: 'nowrap' }}>{country.currency}</TableCell>

                  <TableCell align="right">{fPct(country.defaultVatRate)}</TableCell>

                  <TableCell sx={{ typography: 'body2' }}>{country.regulator}</TableCell>

                  <TableCell sx={{ whiteSpace: 'nowrap' }}>{country.launchedAt ? fDisplayDate(country.launchedAt) : '—'}</TableCell>

                  <TableCell>
                    <GenericTableRowActions actions={actions} />
                  </TableCell>
                </TableRow>
              );
            })}

            <TableNoData notFound={countries.length === 0} />
          </TableBody>
        </Table>
      </Scrollbar>
    </Card>
  );
}

CitiesCountriesTab.propTypes = {
  countries: PropTypes.array.isRequired,
  cities: PropTypes.array.isRequired,
  onAddCountry: PropTypes.func.isRequired,
  onEditCountry: PropTypes.func.isRequired,
  onToggleCountry: PropTypes.func.isRequired,
};
