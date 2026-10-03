import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Badge from '@mui/material/Badge';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import Divider from '@mui/material/Divider';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Pagination from '@mui/material/Pagination';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { PRICE_RANGES, AVAILABILITY_OPTIONS } from 'src/utils/constants';

import { Iconify } from 'src/components/iconify';
import { GoldDivider, ShopBreadcrumbs } from 'src/components/shop/common';
import { ProductGrid, ProductSort, ProductFilters } from 'src/components/shop/ecommerce';

import { SearchBar } from 'src/layouts/store/search-bar';

import { useProductListing } from 'src/features/products/use-product-listing';

const SIDEBAR_WIDTH = 264;

const chipLabel = (key, value) => {
  if (key === 'prices') return PRICE_RANGES.find((r) => r.id === value)?.label ?? value;
  if (key === 'availability') return AVAILABILITY_OPTIONS.find((o) => o.id === value)?.label ?? value;
  return value;
};

export function ProductListingView({ page, isSearch = false }) {
  const filterDrawer = useBoolean();
  const listing = useProductListing({ preset: page.preset, defaultSort: page.defaultSort, withSearch: isSearch });
  const { filters, activeFilterCount } = listing;

  const title = isSearch ? (listing.query ? `Results for “${listing.query}”` : 'Search') : page.title;
  const description = isSearch ? (listing.query ? null : 'Find suits by name, fabric, colour or SKU.') : page.description;

  const filtersPanel = (
    <ProductFilters
      products={listing.products}
      filters={filters}
      lockedFilters={page.preset}
      onToggle={listing.toggleFilter}
      onReset={listing.resetFilters}
      activeCount={activeFilterCount}
    />
  );

  const activeChips = Object.entries(filters)
    .filter(([key]) => !(key in page.preset))
    .flatMap(([key, values]) => values.map((value) => ({ key, value })));

  return (
    <Container maxWidth="xl" sx={{ pt: { xs: 2.5, md: 4 }, pb: { xs: 6, md: 10 } }}>
      <ShopBreadcrumbs
        links={[
          { name: 'Home', href: paths.shop.root },
          ...(page.slug !== 'products' ? [{ name: 'All Fabrics', href: paths.shop.products }] : []),
          { name: isSearch ? 'Search' : page.title },
        ]}
      />

      <Box sx={{ mt: { xs: 2, md: 3 }, mb: { xs: 3, md: 4 } }}>
        <Typography variant="h2" component="h1">
          {title}
        </Typography>
        <GoldDivider align="left" sx={{ my: 1.5 }} />
        {description && (
          <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 640 }}>
            {description}
          </Typography>
        )}
        {isSearch && <SearchBar autoFocus={!listing.query} sx={{ mt: 2.5, maxWidth: 560 }} />}
      </Box>

      <Stack direction="row" spacing={4} alignItems="flex-start">
        <Box
          component="aside"
          sx={{
            width: SIDEBAR_WIDTH,
            flexShrink: 0,
            display: { xs: 'none', md: 'block' },
            position: 'sticky',
            top: 176,
            maxHeight: 'calc(100vh - 196px)',
            overflowY: 'auto',
            // overflow clips MUI's -11px FormControlLabel margin (and the checkbox ripple) without left padding
            pl: 1.5,
            pr: 1,
          }}
        >
          {filtersPanel}
        </Box>

        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1.5} sx={{ mb: 2 }}>
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <Badge badgeContent={activeFilterCount} color="primary" sx={{ display: { md: 'none' } }}>
                <Button variant="outlined" color="inherit" onClick={filterDrawer.onTrue} startIcon={<Iconify icon="solar:filter-bold" />} aria-haspopup="dialog">
                  Filters
                </Button>
              </Badge>
              <Typography variant="body2" sx={{ color: 'text.secondary' }} aria-live="polite">
                <strong>{listing.total}</strong> {listing.total === 1 ? 'product' : 'products'}
              </Typography>
            </Stack>
            <ProductSort value={listing.sort} onChange={listing.setSort} />
          </Stack>

          {!!activeChips.length && (
            <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: 2.5 }} aria-label="Active filters">
              {activeChips.map(({ key, value }) => (
                <Chip
                  key={`${key}-${value}`}
                  size="small"
                  label={chipLabel(key, value)}
                  onDelete={() => listing.toggleFilter(key, value)}
                  deleteIcon={<Iconify icon="mingcute:close-line" aria-label={`Remove filter ${chipLabel(key, value)}`} />}
                />
              ))}
              <Button size="small" color="primary" onClick={listing.resetFilters}>
                Clear all
              </Button>
            </Stack>
          )}

          <ProductGrid
            products={listing.pageItems}
            loading={listing.isLoading}
            error={listing.isError}
            onRetry={listing.refetch}
            columns={{ xs: 2, sm: 3, lg: 3, xl: 4 }}
            emptyTitle={isSearch && listing.query ? `No results for “${listing.query}”` : 'No products found'}
            emptyAction={
              activeFilterCount ? { actionLabel: 'Clear filters', onAction: listing.resetFilters } : { actionLabel: 'Browse all fabrics', actionHref: paths.shop.products }
            }
          />

          {listing.pageCount > 1 && (
            <Pagination
              count={listing.pageCount}
              page={listing.page}
              onChange={(_, value) => listing.setPage(value)}
              color="primary"
              shape="rounded"
              sx={{ mt: 5, display: 'flex', justifyContent: 'center' }}
              getItemAriaLabel={(type, pageNumber) => (type === 'page' ? `Go to page ${pageNumber}` : `Go to ${type} page`)}
            />
          )}
        </Box>
      </Stack>

      <Drawer anchor="left" open={filterDrawer.value} onClose={filterDrawer.onFalse} PaperProps={{ sx: { width: 320, maxWidth: '88vw' } }}>
        <Stack direction="row" justifyContent="flex-end" sx={{ px: 1, pt: 1 }}>
          <IconButton onClick={filterDrawer.onFalse} aria-label="Close filters">
            <Iconify icon="mingcute:close-line" />
          </IconButton>
        </Stack>
        <Box sx={{ px: 2.5, pb: 2, overflowY: 'auto', flexGrow: 1 }}>{filtersPanel}</Box>
        <Divider />
        <Box sx={{ p: 2 }}>
          <Button fullWidth size="large" variant="contained" color="primary" onClick={filterDrawer.onFalse}>
            Show {listing.total} {listing.total === 1 ? 'product' : 'products'}
          </Button>
        </Box>
      </Drawer>
    </Container>
  );
}
