import dayjs from 'dayjs';
import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { ErrorState, LoadingState } from 'src/components/shop/common';
import { adminCardSx, SortableList, ScaledPreview, AdminPageHeader, ContentSectionCard } from 'src/components/shop/admin';

import { StoreFooter } from 'src/layouts/store/store-footer';
import { useHomeData, HomeSectionRenderer } from 'src/sections/store/home';
import { AnnouncementBar } from 'src/layouts/store/announcement-bar';

import { useHomepage } from 'src/features/homepage/use-homepage';
import { HOMEPAGE_SECTION_TYPES } from 'src/features/homepage/section-types';
import { useReorderHomepageMutation, useUpdateHomepageSectionMutation } from 'src/store/Reducer/shop-api';

import { summarizeSection } from './section-fields';
import { SectionEditorDialog } from './section-editor-dialog';

function SectionPreviewDialog({ section, sections = [], data, onClose }) {
  return (
    <Dialog fullScreen open={!!section} onClose={onClose}>
      <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: (theme) => `solid 1px ${theme.vars.palette.divider}` }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Preview · {section?.title}
          </Typography>
          <IconButton onClick={onClose} aria-label="Close preview">
            <Iconify icon="mingcute:close-line" />
          </IconButton>
        </Toolbar>
      </AppBar>
      <Box sx={{ bgcolor: 'background.default', flexGrow: 1, pointerEvents: 'none' }}>
        {section?.type === 'announcement' && <AnnouncementBar />}
        {section?.type === 'footer' && <StoreFooter />}
        {section && section.placement === 'body' && <HomeSectionRenderer section={section} data={data} />}
        {section?.id === 'full-page' && (
          <>
            <AnnouncementBar />
            {sections.map((s) => (
              <HomeSectionRenderer key={s.id} section={s} data={data} />
            ))}
            <StoreFooter />
          </>
        )}
      </Box>
    </Dialog>
  );
}

export function HomepageContentView() {
  const homepage = useHomepage();
  const home = useHomeData();
  const [updateSection] = useUpdateHomepageSectionMutation();
  const [reorder] = useReorderHomepageMutation();
  const [editing, setEditing] = useState(null);
  const [previewing, setPreviewing] = useState(null);
  const [body, setBody] = useState([]);

  useEffect(() => {
    setBody(homepage.body);
  }, [homepage.body]);

  if (homepage.isLoading || home.isLoading) return <LoadingState label="Loading homepage content…" />;
  if (homepage.isError) return <ErrorState description={homepage.error?.message} onRetry={homepage.refetch} />;

  const toggle = async (section) => {
    const result = await updateSection({ id: section.id, visible: !section.visible });
    if (result.error) toast.error(result.error.message);
    else toast.success(`${section.title} ${section.visible ? 'hidden' : 'shown'}`, { id: `toggle-${section.id}` });
  };

  const handleReorder = async (next) => {
    setBody(next);
    const result = await reorder(next.map((s) => s.id));
    if (result.error) toast.error(result.error.message);
    else toast.success('Section order saved', { id: 'home-order' });
  };

  const cardProps = (section) => ({
    title: section.title,
    typeLabel: HOMEPAGE_SECTION_TYPES[section.type]?.label,
    icon: HOMEPAGE_SECTION_TYPES[section.type]?.icon,
    summary: summarizeSection(section, home.data),
    visible: section.visible,
    onToggle: () => toggle(section),
    onEdit: () => setEditing(section),
    onPreview: () => setPreviewing(section),
  });

  const visibleCount = body.filter((s) => s.visible).length;

  return (
    <>
      <AdminPageHeader
        title="Homepage Content"
        subtitle={`Last updated ${dayjs(homepage.data?.updatedAt).format('DD MMM YYYY, h:mm A')} · changes go live immediately`}
        links={[{ name: 'Homepage Content' }]}
        actions={
          <>
            <Button
              variant="outlined"
              color="inherit"
              onClick={() => setPreviewing({ id: 'full-page', title: 'Home page' })}
              startIcon={<Iconify icon="solar:monitor-smartphone-bold" />}
            >
              Preview Home Page
            </Button>
            <Button href={paths.shop.root} target="_blank" variant="contained" color="primary" startIcon={<Iconify icon="solar:eye-bold" />}>
              Open Live Store
            </Button>
          </>
        }
      />

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', xl: 'minmax(0, 1fr) minmax(0, 1fr)' }, alignItems: 'start' }}>
        <Stack spacing={3}>
          <Box component="section" aria-labelledby="layout-sections">
            <Typography id="layout-sections" variant="overline" sx={{ color: 'text.secondary', display: 'block', mb: 1 }}>
              Site-wide
            </Typography>
            <Stack spacing={1.5}>
              {homepage.layout.map((section) => (
                <ContentSectionCard key={section.id} {...cardProps(section)} />
              ))}
            </Stack>
          </Box>

          <Box component="section" aria-labelledby="body-sections">
            <Stack direction="row" justifyContent="space-between" alignItems="baseline" sx={{ mb: 1 }}>
              <Typography id="body-sections" variant="overline" sx={{ color: 'text.secondary' }}>
                Home page sections
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {visibleCount} of {body.length} visible · drag to reorder
              </Typography>
            </Stack>
            {!visibleCount && (
              <Alert severity="warning" sx={{ mb: 1.5 }}>
                All sections are hidden — your home page will be empty.
              </Alert>
            )}
            <SortableList
              items={body}
              onReorder={handleReorder}
              renderItem={(section, { handle, moveUp, moveDown }) => <ContentSectionCard {...cardProps(section)} handle={handle} moveUp={moveUp} moveDown={moveDown} />}
            />
          </Box>
        </Stack>

        <Card sx={{ ...adminCardSx, display: { xs: 'none', xl: 'block' }, position: 'sticky', top: 88, overflow: 'hidden' }}>
          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            sx={{ px: 2, py: 1.25, borderBottom: (theme) => `solid 1px ${theme.vars.palette.divider}`, bgcolor: 'background.neutral' }}
          >
            {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
              <Box key={c} sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: c }} />
            ))}
            <Typography variant="caption" sx={{ color: 'text.secondary', pl: 1 }}>
              Live preview · updates as you edit
            </Typography>
          </Stack>
          <Box sx={{ maxHeight: 'calc(100vh - 160px)', overflowY: 'auto' }}>
            <ScaledPreview>
              <AnnouncementBar />
              {body
                .filter((s) => s.visible)
                .map((section) => (
                  <HomeSectionRenderer key={section.id} section={section} data={home.data} />
                ))}
              <StoreFooter />
            </ScaledPreview>
          </Box>
        </Card>
      </Box>

      <SectionEditorDialog section={editing} collections={home.data.collections} banners={home.data.banners} onClose={() => setEditing(null)} />
      <SectionPreviewDialog section={previewing} sections={body.filter((x) => x.visible)} data={home.data} onClose={() => setPreviewing(null)} />
    </>
  );
}
