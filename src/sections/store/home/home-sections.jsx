import { useState } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { FABRICS_BY_SEASON } from 'src/utils/constants';

import { toast } from 'src/components/snackbar';
import { Media, SectionHeading } from 'src/components/shop/common';
import { railSx, TrustBadge, PromoBanner, ProductGrid, CategoryCard, CollectionCard } from 'src/components/shop/ecommerce';

import { pickLiveBanner } from 'src/features/homepage/banner-utils';
import { useSubscribeNewsletterMutation } from 'src/store/Reducer/shop-api';
import { countCategoryProducts } from 'src/features/products/catalog-pages';
import { productsForCollection, selectProductsBySource } from 'src/features/products/filter-utils';

const FABRIC_SLUGS = {
  Lawn: 'lawn',
  Cotton: 'cotton',
  'Chiffon Dupatta': 'chiffon-dupattas',
  Replica: 'replica',
  Khaddar: 'khaddar',
  Linen: 'linen',
  Reshmi: 'reshmi',
};

export function SectionShell({ children, tone = 'default', id, labelledBy, sx }) {
  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={labelledBy}
      sx={{ py: { xs: 5, md: 9 }, overflow: 'hidden', bgcolor: tone === 'neutral' ? 'background.neutral' : 'transparent', ...sx }}
    >
      <Container maxWidth="xl">{children}</Container>
    </Box>
  );
}

export function HomeCategories({ section, data }) {
  const categories = data.categories.filter((c) => c.enabled);

  if (!categories.length) return null;

  return (
    <SectionShell labelledBy={`${section.id}-title`}>
      <SectionHeading id={`${section.id}-title`} title={section.content.heading} subtitle={section.content.subheading} />
      <Box
        sx={[
          {
            display: 'grid',
            columnGap: { md: 2 },
            rowGap: { md: 3 },
            gridTemplateColumns: { md: 'repeat(5, minmax(0, 1fr))', lg: `repeat(${Math.min(categories.length, 9)}, minmax(0, 1fr))` },
          },
          railSx({ xs: '30%', sm: '20%' }),
        ]}
      >
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} count={countCategoryProducts(category, data.products)} />
        ))}
      </Box>
    </SectionShell>
  );
}

// Feature panel beside three products on desktop; the fourth product only appears where the row scrolls or has room
function SpotlightLayout({ feature, products, reverse }) {
  return (
    <Box sx={{ display: 'grid', gap: { xs: 3, lg: 3 }, gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'repeat(12, minmax(0, 1fr))' }, alignItems: 'stretch' }}>
      <Box sx={{ minWidth: 0, gridColumn: { lg: 'span 4' }, order: { lg: reverse ? 2 : 1 } }}>{feature}</Box>
      <Box sx={{ minWidth: 0, gridColumn: { lg: 'span 8' }, order: { lg: reverse ? 1 : 2 } }}>
        <ProductGrid
          rail
          products={products}
          columns={{ xs: 2, md: 4, lg: 3 }}
          sx={{ '& > li:nth-of-type(n + 4)': { display: { lg: 'none' } } }}
          emptyTitle="Products coming soon"
          emptyDescription="Check back shortly for new designs."
        />
      </Box>
    </Box>
  );
}

export function HomeCollection({ section, data }) {
  const { content } = section;
  const collection = data.collections.find((c) => c.id === content.collectionId && c.active);
  if (!collection) return null;
  const products = productsForCollection(data.products, collection, 4);

  return (
    <SectionShell labelledBy={`${section.id}-title`} sx={{ py: { xs: 4, md: 6 } }}>
      <SectionHeading id={`${section.id}-title`} title={content.heading} subtitle={content.subheading} actionHref={content.ctaLink} actionLabel="Shop all" />
      <SpotlightLayout
        reverse={content.reverse}
        products={products}
        feature={<CollectionCard collection={collection} href={content.ctaLink} ctaLabel={`Shop ${collection.name}`} />}
      />
    </SectionShell>
  );
}

function SeasonFabrics({ collection, fabrics, products }) {
  return (
    <Stack sx={{ height: 1 }}>
      <Media
        src={collection?.coverImage}
        artwork={collection?.artwork}
        alt=""
        ratio="auto"
        sx={{
          flexGrow: 1,
          minHeight: { xs: 220, sm: 300, lg: 240 },
          borderRadius: 1,
          '& img, & > svg': { position: 'absolute', inset: 0 },
          '& img': { objectPosition: '50% 20%' },
        }}
      />
      <Box component="ul" sx={{ m: 0, p: 0, mt: 1, listStyle: 'none' }}>
        {fabrics.map((fabric) => {
          const count = products.filter((p) => p.fabricType === fabric).length;
          return (
            <Box component="li" key={fabric} sx={{ borderBottom: (theme) => `solid 1px ${theme.vars.palette.divider}` }}>
              <Link
                component={RouterLink}
                href={paths.shop.category(FABRIC_SLUGS[fabric])}
                color="inherit"
                underline="none"
                sx={{
                  py: 1.25,
                  gap: 2,
                  display: 'flex',
                  alignItems: 'baseline',
                  '&:hover .fabric-name': { textDecoration: 'underline', textDecorationThickness: 1, textUnderlineOffset: 5 },
                }}
              >
                <Typography component="span" className="fabric-name" sx={{ flexGrow: 1, fontSize: 20, lineHeight: 1.3, fontFamily: (theme) => theme.typography.h1.fontFamily }}>
                  {fabric}
                </Typography>
                <Typography component="span" variant="body2" sx={{ color: 'text.secondary' }}>
                  {count} {count === 1 ? 'style' : 'styles'}
                </Typography>
              </Link>
            </Box>
          );
        })}
      </Box>
    </Stack>
  );
}

export function HomeSeason({ section, data }) {
  const { content } = section;
  const collection = data.collections.find((c) => c.id === content.collectionId && c.active);
  const active = data.products.filter((p) => p.status === 'Active');
  const pool = collection ? productsForCollection(data.products, collection) : active.filter((p) => p.season === content.season);

  return (
    <SectionShell tone="neutral" labelledBy={`${section.id}-title`}>
      <SectionHeading
        id={`${section.id}-title`}
        title={content.heading}
        subtitle={content.subheading}
        actionHref={content.ctaLink}
        actionLabel={`Shop ${content.season?.toLowerCase()}`}
      />
      <SpotlightLayout
        reverse={content.season === 'Winter'}
        products={pool.slice(0, 4)}
        feature={<SeasonFabrics collection={collection} fabrics={FABRICS_BY_SEASON[content.season] ?? []} products={active} />}
      />
    </SectionShell>
  );
}

export function HomeProductRail({ section, data }) {
  const { content } = section;
  const products = selectProductsBySource(data.products, content.source, content.limit);

  return (
    <SectionShell labelledBy={`${section.id}-title`}>
      <SectionHeading id={`${section.id}-title`} title={content.heading} subtitle={content.subheading} actionHref={content.ctaLink} />
      <ProductGrid rail products={products} columns={{ xs: 2, sm: 3, md: 4 }} emptyTitle="No products to show yet" />
    </SectionShell>
  );
}

export function HomePromo({ section, data }) {
  const banner = pickLiveBanner(data.banners, section.content.bannerId);
  if (!banner) return null;

  return (
    <SectionShell sx={{ py: { xs: 3, md: 5 } }}>
      <PromoBanner banner={banner} />
    </SectionShell>
  );
}

export function HomeTrust({ section }) {
  const badges = section.content.badges ?? [];

  return (
    <Box component="section" aria-label="Why shop with us" sx={{ py: { xs: 4, md: 5 }, borderTop: (theme) => `solid 1px ${theme.vars.palette.divider}` }}>
      <Container maxWidth="xl">
        <Box
          sx={{
            display: 'grid',
            gap: { xs: 2.5, md: 3 },
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))', lg: `repeat(${badges.length || 1}, minmax(0, 1fr))` },
          }}
        >
          {badges.map((badge) => (
            <TrustBadge key={badge.title} {...badge} />
          ))}
        </Box>
      </Container>
    </Box>
  );
}

export function HomeNewsletter({ section }) {
  const { content } = section;
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribe, { isLoading }] = useSubscribeNewsletterMutation();

  const onSubmit = async (event) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    const result = await subscribe(email);
    if (result.error) toast.error(result.error.message);
    else {
      toast.success('You’re subscribed!', { description: 'Watch your inbox for new arrivals and offers.' });
      setEmail('');
    }
  };

  return (
    <SectionShell tone="neutral" labelledBy={`${section.id}-title`} sx={{ py: { xs: 5, md: 7 } }}>
      <Box sx={{ display: 'grid', gap: { xs: 3, md: 6 }, alignItems: 'center', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(0, 480px)' } }}>
        <Box>
          <Typography variant="h2" id={`${section.id}-title`}>
            {content.heading}
          </Typography>
          <Typography variant="body1" sx={{ mt: 1, maxWidth: 520, color: 'text.secondary' }}>
            {content.subheading}
          </Typography>
        </Box>

        <Stack component="form" onSubmit={onSubmit} noValidate direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
          <TextField
            fullWidth
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Your email address"
            error={!!error}
            helperText={error}
            inputProps={{ 'aria-label': 'Email address', autoComplete: 'email', inputMode: 'email' }}
            sx={{ '& .MuiInputBase-root': { bgcolor: 'background.paper' } }}
          />
          <LoadingButton type="submit" loading={isLoading} variant="contained" color="primary" size="large" sx={{ height: 54, px: 4, flexShrink: 0 }}>
            {content.buttonText || 'Subscribe'}
          </LoadingButton>
        </Stack>
      </Box>
    </SectionShell>
  );
}
