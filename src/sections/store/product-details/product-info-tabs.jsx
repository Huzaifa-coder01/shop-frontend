import { forwardRef } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Stack from '@mui/material/Stack';
import Accordion from '@mui/material/Accordion';
import Typography from '@mui/material/Typography';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';

import { fPKR } from 'src/utils/currency';

import { Iconify } from 'src/components/iconify';

import { STICKY_TOP } from 'src/layouts/store/config-layout';

import { ProductReviews } from './product-reviews';

function BulletList({ items, icon = 'solar:check-circle-bold' }) {
  return (
    <Stack component="ul" spacing={1.25} sx={{ listStyle: 'none', p: 0, m: 0 }}>
      {items.map((item) => (
        <Stack key={item} component="li" direction="row" spacing={1.25} alignItems="flex-start">
          <Iconify icon={icon} width={18} sx={{ color: 'primary.main', mt: 0.25, flexShrink: 0 }} />
          <Typography variant="body2">{item}</Typography>
        </Stack>
      ))}
    </Stack>
  );
}

function buildPanels(product, reviews, shipping) {
  const freeAbove = shipping?.freeShippingThreshold;
  return [
    {
      value: 'description',
      label: 'Description',
      content: (
        <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.7, maxWidth: 680 }}>
          {product.description}
        </Typography>
      ),
    },
    { value: 'included', label: 'What’s Included', content: <BulletList items={product.whatsIncluded ?? []} /> },
    {
      value: 'fabric',
      label: 'Fabric Details',
      content: (
        <Stack spacing={2}>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            {product.fabricDetails}
          </Typography>
          <Box component="dl" sx={{ m: 0, display: 'grid', gridTemplateColumns: 'max-content 1fr', columnGap: 3, rowGap: 1, typography: 'body2' }}>
            {[
              ['Fabric', product.fabricType],
              ['Suit type', product.suitType],
              ['Season', product.season],
              ['Colours', product.colors?.join(', ')],
              ['Tailoring', 'Unstitched'],
            ].map(([term, value]) => (
              <Box key={term} sx={{ display: 'contents' }}>
                <Box component="dt" sx={{ color: 'text.secondary' }}>
                  {term}
                </Box>
                <Box component="dd" sx={{ m: 0, fontWeight: 600 }}>
                  {value}
                </Box>
              </Box>
            ))}
          </Box>
        </Stack>
      ),
    },
    { value: 'care', label: 'Care Instructions', content: <BulletList items={product.careInstructions ?? []} icon="solar:washing-machine-bold" /> },
    {
      value: 'delivery',
      label: 'Delivery Information',
      content: (
        <BulletList
          icon="solar:delivery-bold"
          items={[
            `Standard delivery: ${shipping?.standardDays ?? '2-3 working days'} (${fPKR(shipping?.standardFee ?? 200)})`,
            `Nationwide delivery: ${shipping?.nationwideDays ?? '3-5 working days'} (${fPKR(shipping?.nationwideFee ?? 250)})`,
            freeAbove ? `Free shipping on orders above ${fPKR(freeAbove)}` : 'Shipping calculated at checkout',
            'Cash on Delivery available across Pakistan',
            'Exchange within 7 days for unused, unwashed fabric',
          ]}
        />
      ),
    },
    { value: 'reviews', label: `Reviews (${reviews.length})`, content: <ProductReviews product={product} reviews={reviews} /> },
  ];
}

export const ProductInfoTabs = forwardRef(({ product, reviews, shipping, tab, onTabChange }, ref) => {
  const panels = buildPanels(product, reviews, shipping);

  return (
    <Box ref={ref} sx={{ scrollMarginTop: STICKY_TOP }}>
      <Box sx={{ display: { xs: 'none', md: 'block' } }}>
        <Tabs
          value={tab}
          onChange={(_, value) => onTabChange(value)}
          variant="scrollable"
          scrollButtons={false}
          aria-label="Product information"
          sx={{ borderBottom: (theme) => `solid 1px ${theme.vars.palette.divider}` }}
        >
          {panels.map((panel) => (
            <Tab key={panel.value} value={panel.value} label={panel.label} id={`tab-${panel.value}`} aria-controls={`panel-${panel.value}`} />
          ))}
        </Tabs>
        {panels.map((panel) => (
          <Box key={panel.value} role="tabpanel" id={`panel-${panel.value}`} aria-labelledby={`tab-${panel.value}`} hidden={tab !== panel.value} sx={{ py: 4 }}>
            {tab === panel.value && panel.content}
          </Box>
        ))}
      </Box>

      <Box sx={{ display: { md: 'none' } }}>
        {panels.map((panel) => (
          <Accordion key={panel.value} expanded={tab === panel.value} onChange={(_, expanded) => onTabChange(expanded ? panel.value : false)} disableGutters>
            <AccordionSummary expandIcon={<Iconify icon="eva:arrow-ios-downward-fill" />}>
              <Typography variant="subtitle1">{panel.label}</Typography>
            </AccordionSummary>
            <AccordionDetails>{panel.content}</AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Box>
  );
});
