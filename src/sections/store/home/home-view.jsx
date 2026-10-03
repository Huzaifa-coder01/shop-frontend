import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Container from '@mui/material/Container';

import { ErrorState, ProductGridSkeleton } from 'src/components/shop/common';

import { useHomepage } from 'src/features/homepage/use-homepage';

import { useHomeData } from './use-home-data';
import { HomeSectionRenderer } from './home-section-renderer';

// ----------------------------------------------------------------------

function HomeSkeleton() {
  return (
    <Box aria-busy aria-label="Loading home page">
      <Skeleton variant="rectangular" sx={{ height: { xs: 480, md: 620 } }} />
      <Container maxWidth="xl" sx={{ py: 8 }}>
        <Skeleton sx={{ width: 280, height: 48, mx: 'auto', mb: 4 }} />
        <ProductGridSkeleton count={4} />
      </Container>
    </Box>
  );
}

export function HomeView() {
  const homepage = useHomepage();
  const { data, isLoading, isError, refetch } = useHomeData();

  if (homepage.isLoading || isLoading) return <HomeSkeleton />;

  if (homepage.isError || isError) {
    return (
      <ErrorState
        title="We couldn’t load the store"
        onRetry={() => {
          homepage.refetch();
          refetch();
        }}
      />
    );
  }

  return (
    <>
      {homepage.body
        .filter((section) => section.visible)
        .map((section) => (
          <HomeSectionRenderer key={section.id} section={section} data={data} />
        ))}
    </>
  );
}
