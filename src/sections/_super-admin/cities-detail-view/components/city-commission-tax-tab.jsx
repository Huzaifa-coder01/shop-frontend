import PropTypes from 'prop-types';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import FormControlLabel from '@mui/material/FormControlLabel';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Unstable_Grid2';

import { fDisplayDate } from 'src/utils/format-time';

import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';

import { COMMISSION_VERTICALS, PLATFORM_COMMISSION, fPct } from '../../cities-view/cities-config';

// ----------------------------------------------------------------------

const LICENSE_WARNING_DAYS = 60;

const pct = { endAdornment: <InputAdornment position="end">%</InputAdornment> };
const usd = { startAdornment: <InputAdornment position="start">$</InputAdornment> };

// An empty override field means "inherit the platform rate"
const toFieldValue = (value) => (value == null ? '' : String(value));
const toStoredValue = (value) => (value === '' || value == null ? null : Number(value));

// ----------------------------------------------------------------------

export function CityCommissionTaxTab({ city, country, canManage, onSaveCommission, onSaveTax }) {
  const [commission, setCommission] = useState({});
  const [tax, setTax] = useState({});

  useEffect(() => {
    setCommission({
      stays: toFieldValue(city.commission?.stays),
      cars: toFieldValue(city.commission?.cars),
      combo: toFieldValue(city.commission?.combo),
      serviceFeePct: city.commission?.serviceFeePct ?? 0,
      bookingFee: city.commission?.bookingFee ?? 0,
      cancellationFeePct: city.commission?.cancellationFeePct ?? 0,
    });

    setTax({
      vatRate: city.tax?.vatRate ?? 0,
      tourismLevyPct: city.tax?.tourismLevyPct ?? 0,
      withholdingTaxPct: city.tax?.withholdingTaxPct ?? 0,
      taxRegistrationId: city.tax?.taxRegistrationId ?? '',
      invoicePrefix: city.tax?.invoicePrefix ?? '',
      regulator: city.tax?.regulator ?? '',
      licenseNumber: city.tax?.licenseNumber ?? '',
      licenseExpiresAt: city.tax?.licenseExpiresAt ?? null,
      eInvoicing: Boolean(city.tax?.eInvoicing),
    });
  }, [city]);

  const setCommissionField = (key, value) => setCommission((prev) => ({ ...prev, [key]: value }));
  const setTaxField = (key, value) => setTax((prev) => ({ ...prev, [key]: value }));

  const handleSaveCommission = () => {
    onSaveCommission({
      stays: toStoredValue(commission.stays),
      cars: toStoredValue(commission.cars),
      combo: toStoredValue(commission.combo),
      serviceFeePct: Number(commission.serviceFeePct) || 0,
      bookingFee: Number(commission.bookingFee) || 0,
      cancellationFeePct: Number(commission.cancellationFeePct) || 0,
    });
  };

  const handleSaveTax = () => {
    onSaveTax({
      ...tax,
      vatRate: Number(tax.vatRate) || 0,
      tourismLevyPct: Number(tax.tourismLevyPct) || 0,
      withholdingTaxPct: Number(tax.withholdingTaxPct) || 0,
    });
  };

  const licenseDays = tax.licenseExpiresAt ? dayjs(tax.licenseExpiresAt).diff(dayjs(), 'day') : null;
  const licenseExpiring = licenseDays != null && licenseDays <= LICENSE_WARNING_DAYS;

  return (
    <Grid container spacing={3}>
      <Grid xs={12} md={6}>
        <Card sx={{ height: 1 }}>
          <CardHeader title="Commission & fees" subheader="Leave a rate empty to inherit the platform master rate" />

          <Stack spacing={3} sx={{ p: 3 }}>
            {COMMISSION_VERTICALS.map((vertical) => {
              const raw = commission[vertical.value];
              const isOverride = raw !== '' && raw != null;
              const effective = isOverride ? Number(raw) : PLATFORM_COMMISSION[vertical.value];

              return (
                <Stack key={vertical.value} direction="row" spacing={2} alignItems="center">
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ width: 130, flexShrink: 0 }}>
                    <Iconify icon={vertical.icon} width={20} sx={{ color: 'text.secondary' }} />
                    <Box sx={{ typography: 'subtitle2' }}>{vertical.label}</Box>
                  </Stack>

                  <TextField
                    size="small"
                    type="number"
                    value={raw}
                    disabled={!canManage}
                    onChange={(event) => setCommissionField(vertical.value, event.target.value)}
                    placeholder={String(PLATFORM_COMMISSION[vertical.value])}
                    InputProps={pct}
                    sx={{ width: 130 }}
                  />

                  <Stack sx={{ flexGrow: 1 }}>
                    <Box sx={{ typography: 'body2' }}>Effective {fPct(effective)}</Box>
                    <Box sx={{ typography: 'caption', color: 'text.disabled' }}>Platform {fPct(PLATFORM_COMMISSION[vertical.value])}</Box>
                  </Stack>

                  <Label variant="soft" color={isOverride ? 'warning' : 'default'}>
                    {isOverride ? 'Override' : 'Inherited'}
                  </Label>
                </Stack>
              );
            })}

            <Box rowGap={2.5} columnGap={2} display="grid" gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(3, 1fr)' }}>
              <TextField
                label="Service fee"
                type="number"
                size="small"
                value={commission.serviceFeePct ?? ''}
                disabled={!canManage}
                onChange={(event) => setCommissionField('serviceFeePct', event.target.value)}
                InputProps={pct}
              />

              <TextField
                label="Booking fee"
                type="number"
                size="small"
                value={commission.bookingFee ?? ''}
                disabled={!canManage}
                onChange={(event) => setCommissionField('bookingFee', event.target.value)}
                InputProps={usd}
              />

              <TextField
                label="Cancellation fee"
                type="number"
                size="small"
                value={commission.cancellationFeePct ?? ''}
                disabled={!canManage}
                onChange={(event) => setCommissionField('cancellationFeePct', event.target.value)}
                InputProps={pct}
              />
            </Box>

            {canManage && (
              <Button variant="contained" onClick={handleSaveCommission} sx={{ alignSelf: 'flex-start', px: 3 }}>
                Save commission
              </Button>
            )}
          </Stack>
        </Card>
      </Grid>

      <Grid xs={12} md={6}>
        <Card sx={{ height: 1 }}>
          <CardHeader title="Tax & regulatory" subheader={`${country?.name ?? 'Country'} default VAT is ${fPct(country?.defaultVatRate)}`} />

          <Stack spacing={2.5} sx={{ p: 3 }}>
            {licenseExpiring && (
              <Alert severity={licenseDays < 0 ? 'error' : 'warning'}>
                {licenseDays < 0
                  ? `The operating licence expired on ${fDisplayDate(tax.licenseExpiresAt)}.`
                  : `The operating licence expires in ${licenseDays} days (${fDisplayDate(tax.licenseExpiresAt)}).`}
              </Alert>
            )}

            <Box rowGap={2.5} columnGap={2} display="grid" gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(3, 1fr)' }}>
              <TextField
                label="VAT"
                type="number"
                size="small"
                value={tax.vatRate ?? ''}
                disabled={!canManage}
                onChange={(event) => setTaxField('vatRate', event.target.value)}
                InputProps={pct}
              />

              <TextField
                label="Tourism levy"
                type="number"
                size="small"
                value={tax.tourismLevyPct ?? ''}
                disabled={!canManage}
                onChange={(event) => setTaxField('tourismLevyPct', event.target.value)}
                InputProps={pct}
              />

              <TextField
                label="Withholding"
                type="number"
                size="small"
                value={tax.withholdingTaxPct ?? ''}
                disabled={!canManage}
                onChange={(event) => setTaxField('withholdingTaxPct', event.target.value)}
                InputProps={pct}
              />
            </Box>

            <Box rowGap={2.5} columnGap={2} display="grid" gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)' }}>
              <TextField
                label="Tax registration ID"
                size="small"
                value={tax.taxRegistrationId ?? ''}
                disabled={!canManage}
                onChange={(event) => setTaxField('taxRegistrationId', event.target.value)}
              />

              <TextField
                label="Invoice prefix"
                size="small"
                value={tax.invoicePrefix ?? ''}
                disabled={!canManage}
                onChange={(event) => setTaxField('invoicePrefix', event.target.value)}
              />

              <TextField label="Regulator" size="small" value={tax.regulator ?? ''} disabled={!canManage} onChange={(event) => setTaxField('regulator', event.target.value)} />

              <TextField
                label="Licence number"
                size="small"
                value={tax.licenseNumber ?? ''}
                disabled={!canManage}
                onChange={(event) => setTaxField('licenseNumber', event.target.value)}
              />
            </Box>

            <FormControlLabel
              control={<Switch checked={Boolean(tax.eInvoicing)} disabled={!canManage} onChange={(event) => setTaxField('eInvoicing', event.target.checked)} />}
              label="E-invoicing required in this city"
            />

            {canManage && (
              <Button variant="contained" onClick={handleSaveTax} sx={{ alignSelf: 'flex-start', px: 3 }}>
                Save tax settings
              </Button>
            )}
          </Stack>
        </Card>
      </Grid>
    </Grid>
  );
}

CityCommissionTaxTab.propTypes = {
  city: PropTypes.object.isRequired,
  country: PropTypes.object,
  canManage: PropTypes.bool,
  onSaveCommission: PropTypes.func.isRequired,
  onSaveTax: PropTypes.func.isRequired,
};
