import { useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/paths';

import { FABRICS_BY_SEASON } from 'src/utils/constants';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { FabricArt, SectionHeading } from 'src/components/shop/common';
import { TrustBadge, PromoBanner, ProductGrid, CategoryCard, CollectionCard, gridColumnsSx } from 'src/components/shop/ecommerce';

import { pickLiveBanner } from 'src/features/homepage/banner-utils';
import { useSubscribeNewsletterMutation } from 'src/store/Reducer/shop-api';
import { countCategoryProducts } from 'src/features/products/catalog-pages';
import { productsForCollection, selectProductsBySource } from 'src/features/products/filter-utils';

// ----------------------------------------------------------------------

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
    <Box component="section" id={id} aria-labelledby={labelledBy} sx={{ py: { xs: 5, md: 9 }, bgcolor: tone === 'paper' ? 'background.paper' : 'transparent', ...sx }}>
      <Container maxWidth="xl">{children}</Container>
    </Box>
  );
}

// ----------------------------------------------------------------------

export function HomeCategories({ section, data }) {
  const categories = data.categories.filter((c) => c.enabled);

  if (!categories.length) return null;

  return (
    <SectionShell labelledBy={`${section.id}-title`}>
      <SectionHeading id={`${section.id}-title`} title={section.content.heading} subtitle={section.content.subheading} eyebrow="Explore" />
      <Box
        sx={{
          display: 'grid',
          gap: { xs: 1.5, md: 2.5 },
          gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(5, 1fr)', lg: 'repeat(9, 1fr)' },
        }}
      >
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} count={countCategoryProducts(category, data.products)} />
        ))}
      </Box>
    </SectionShell>
  );
}

// ----------------------------------------------------------------------

function SpotlightLayout({ banner, products, reverse }) {
  return (
    <Box sx={{ display: 'grid', gap: { xs: 2, md: 3 }, gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'repeat(12, 1fr)' }, alignItems: 'stretch' }}>
      <Box sx={{ gridColumn: { lg: 'span 4' }, order: { lg: reverse ? 2 : 1 } }}>{banner}</Box>
      <Box sx={{ gridColumn: { lg: 'span 8' }, order: { lg: reverse ? 1 : 2 } }}>
        <ProductGrid products={products} columns={{ xs: 2, sm: 4 }} emptyTitle="Products coming soon" emptyDescription="Check back shortly for new designs." />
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
    <SectionShell tone={content.reverse ? 'paper' : 'default'} labelledBy={`${section.id}-title`}>
      <SectionHeading id={`${section.id}-title`} title={content.heading} subtitle={content.subheading} align="left" actionHref={content.ctaLink} actionLabel="Shop all" />
      <SpotlightLayout
        reverse={content.reverse}
        products={products}
        banner={<CollectionCard collection={collection} eyebrow="Featured Collection" href={content.ctaLink} ctaLabel="Explore Collection" />}
      />
    </SectionShell>
  );
}

export function HomeSeason({ section, data }) {
  const { content } = section;
  const collection = data.collections.find((c) => c.id === content.collectionId && c.active);
  const pool = collection ? productsForCollection(data.products, collection) : data.products.filter((p) => p.season === content.season && p.status === 'Active');
  const fabrics = FABRICS_BY_SEASON[content.season] ?? [];
  const winter = content.season === 'Winter';

  return (
    <SectionShell tone={winter ? 'paper' : 'default'} labelledBy={`${section.id}-title`}>
      <SectionHeading
        id={`${section.id}-title`}
        title={content.heading}
        subtitle={content.subheading}
        eyebrow={winter ? 'Cold Weather Edit' : 'Warm Weather Edit'}
        align="left"
        actionHref={content.ctaLink}
        actionLabel={`Shop ${content.season}`}
      />
      <SpotlightLayout
        reverse={winter}
        products={pool.slice(0, 4)}
        banner={
          <CollectionCard
            collection={collection}
            eyebrow={`${fabrics.length} fabrics`}
            title={content.heading}
            href={content.ctaLink}
            ctaLabel={`Shop ${content.season}`}
            chips={fabrics.map((fabric) => ({ label: fabric, href: paths.shop.category(FABRIC_SLUGS[fabric]) }))}
          />
        }
      />
    </SectionShell>
  );
}

// ----------------------------------------------------------------------

export function HomeProductRail({ section, data }) {
  const { content } = section;
  const products = selectProductsBySource(data.products, content.source, content.limit);

  return (
    <SectionShell tone={content.source === 'best-sellers' ? 'paper' : 'default'} labelledBy={`${section.id}-title`}>
      <SectionHeading id={`${section.id}-title`} title={content.heading} subtitle={content.subheading} align="left" actionHref={content.ctaLink} />
      <ProductGrid products={products} columns={{ xs: 2, sm: 3, md: 4 }} emptyTitle="No products to show yet" />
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
    <Box
      component="section"
      aria-label="Why shop with us"
      sx={{ py: { xs: 4, md: 6 }, bgcolor: 'background.neutral', borderBlock: (theme) => `solid 1px ${theme.vars.palette.divider}` }}
    >
      <Container maxWidth="xl">
        <Box sx={{ ...gridColumnsSx({ xs: 2, sm: 3, md: badges.length || 1 }), rowGap: { xs: 3, md: 0 } }}>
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
    <SectionShell>
      <Box sx={{ position: 'relative', overflow: 'hidden', borderRadius: 3, bgcolor: 'primary.main', color: 'common.white', px: { xs: 3, md: 8 }, py: { xs: 5, md: 7 } }}>
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, opacity: 0.12 }}>
          <FabricArt artwork={{ base: '#6B1F2B', accent: '#F5EBDA', motif: 'paisley' }} width={1200} height={400} label="" />
        </Box>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} alignItems="center" justifyContent="space-between" sx={{ position: 'relative' }}>
          <Box sx={{ maxWidth: 520, textAlign: { xs: 'center', md: 'left' } }}>
            <Iconify icon="solar:letter-opened-bold-duotone" width={40} sx={{ color: 'secondary.light', mb: 1 }} />
            <Typography variant="h3" component="h2" id={`${section.id}-title`}>
              {content.heading}
            </Typography>
            <Typography variant="body1" sx={{ mt: 1, color: 'primary.lighter' }}>
              {content.subheading}
            </Typography>
          </Box>

          <Stack component="form" onSubmit={onSubmit} noValidate direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ width: { xs: 1, md: 460 } }}>
            <TextField
              fullWidth
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Your email address"
              error={!!error}
              helperText={error}
              inputProps={{ 'aria-label': 'Email address' }}
              FormHelperTextProps={{ sx: { color: 'secondary.lighter !important' } }}
              sx={{ '& .MuiInputBase-root': { bgcolor: 'background.paper' } }}
            />
            <LoadingButton type="submit" loading={isLoading} variant="contained" color="secondary" size="large" sx={{ height: 54, px: 4, flexShrink: 0 }}>
              {content.buttonText || 'Subscribe'}
            </LoadingButton>
          </Stack>
        </Stack>
      </Box>
    </SectionShell>
  );
}
