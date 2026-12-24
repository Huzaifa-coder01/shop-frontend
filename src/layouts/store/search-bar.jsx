import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Autocomplete from '@mui/material/Autocomplete';
import InputAdornment from '@mui/material/InputAdornment';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useDebounce } from 'src/hooks/use-debounce';

import { fPKR } from 'src/utils/currency';

import { Iconify } from 'src/components/iconify';
import { ProductMedia } from 'src/components/shop/common';

import { useGetProductsQuery } from 'src/store/Reducer/shop-api';
import { matchesSearch } from 'src/features/products/filter-utils';
import { getEffectivePrice } from 'src/features/products/product-utils';

const MAX_SUGGESTIONS = 6;

export function SearchBar({ autoFocus, onDone, sx }) {
  const router = useRouter();
  const [params] = useSearchParams();
  const [input, setInput] = useState(params.get('q') ?? '');
  const debounced = useDebounce(input, 200);
  const { data: products = [], isLoading } = useGetProductsQuery();

  useEffect(() => {
    setInput(params.get('q') ?? '');
  }, [params]);

  const options = debounced.trim() ? products.filter((p) => matchesSearch(p, debounced.trim())).slice(0, MAX_SUGGESTIONS) : [];

  const submit = (value) => {
    const query = value.trim();
    router.push(paths.shop.search(query));
    onDone?.();
  };

  return (
    <Box
      component="form"
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        submit(input);
      }}
      sx={{ width: 1, ...sx }}
    >
      <Autocomplete
        freeSolo
        fullWidth
        options={options}
        loading={isLoading}
        filterOptions={(x) => x}
        inputValue={input}
        onInputChange={(_, value) => setInput(value)}
        getOptionLabel={(option) => (typeof option === 'string' ? option : option.name)}
        onChange={(_, option, reason) => {
          if (option && typeof option !== 'string') {
            router.push(paths.shop.product(option.id));
            setInput('');
            onDone?.();
          } else if (reason === 'createOption' && typeof option === 'string') {
            submit(option);
          }
        }}
        noOptionsText="No matching fabrics"
        slotProps={{ popper: { placement: 'bottom-end', sx: { minWidth: { lg: 400 } } } }}
        renderOption={({ key, ...props }, option) => (
          <Box component="li" key={option.id} {...props}>
            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ width: 1 }}>
              <ProductMedia product={option} ratio="1 / 1" sx={{ width: 44, borderRadius: 1, flexShrink: 0 }} />
              <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                <Typography variant="subtitle2" noWrap>
                  {option.name}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {option.fabricType} · {option.suitType}
                </Typography>
              </Box>
              <Typography variant="subtitle2" sx={{ flexShrink: 0 }}>
                {fPKR(getEffectivePrice(option))}
              </Typography>
            </Stack>
          </Box>
        )}
        renderInput={(inputParams) => (
          <TextField
            {...inputParams}
            autoFocus={autoFocus}
            size="small"
            placeholder="Search fabrics"
            inputProps={{ ...inputParams.inputProps, 'aria-label': 'Search products', enterKeyHint: 'search' }}
            InputProps={{
              ...inputParams.InputProps,
              startAdornment: (
                <InputAdornment position="start">
                  <Iconify icon="eva:search-fill" sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
              sx: {
                bgcolor: 'background.neutral',
                pl: '12px !important',
                '& .MuiOutlinedInput-notchedOutline': { borderColor: 'transparent' },
                '&.Mui-focused': { bgcolor: 'background.paper' },
              },
            }}
          />
        )}
      />
    </Box>
  );
}
