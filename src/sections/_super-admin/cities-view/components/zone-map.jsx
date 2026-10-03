import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material/styles';

import { EmptyContent } from 'src/components/empty-content';
import { Iconify } from 'src/components/iconify';

import { ZONE_TYPES, ZONE_TYPE_MAP } from '../cities-config';

// ----------------------------------------------------------------------
// Schematic zone map. Polygons are percentage coordinates drawn as SVG
// over a grid backdrop — no Mapbox token needed. Real GeoJSON would only
// change this renderer.
// ----------------------------------------------------------------------

const GRID_BACKGROUND = `
  linear-gradient(rgba(145,158,171,0.15) 1px, transparent 1px),
  linear-gradient(90deg, rgba(145,158,171,0.15) 1px, transparent 1px)
`;

const centroid = (polygon) => {
  const total = polygon.reduce((acc, [x, y]) => [acc[0] + x, acc[1] + y], [0, 0]);
  return [total[0] / polygon.length, total[1] / polygon.length];
};

export function ZoneMap({ zones = [], selectedZoneId, onSelectZone, height = 420, showLegend = true, sx }) {
  const theme = useTheme();

  const colorOf = (type) => theme.palette[ZONE_TYPE_MAP[type]?.color ?? 'grey']?.main ?? theme.palette.grey[500];

  if (!zones.length) {
    return (
      <Box sx={{ borderRadius: 2, bgcolor: 'background.neutral', ...sx }}>
        <EmptyContent title="No zones drawn yet" description="Add an operating zone to put this city on the map." sx={{ py: 8 }} />
      </Box>
    );
  }

  return (
    <Box sx={sx}>
      <Box
        sx={{
          height,
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 2,
          bgcolor: 'background.neutral',
          backgroundImage: GRID_BACKGROUND,
          backgroundSize: '40px 40px',
        }}
      >
        <Box component="svg" viewBox="0 0 100 100" preserveAspectRatio="none" sx={{ position: 'absolute', inset: 0, width: 1, height: 1 }}>
          {zones.map((item) => {
            const color = colorOf(item.type);
            const isSelected = item.id === selectedZoneId;
            const isPaused = item.status === 'Paused';

            return (
              <polygon
                key={item.id}
                points={item.polygon.map(([x, y]) => `${x},${y}`).join(' ')}
                fill={color}
                fillOpacity={isPaused ? 0.08 : (isSelected && 0.34) || 0.18}
                stroke={color}
                strokeOpacity={isPaused ? 0.5 : 1}
                strokeWidth={isSelected ? 1.1 : 0.6}
                strokeDasharray={isPaused ? '2 1.5' : undefined}
                vectorEffect="non-scaling-stroke"
                style={{ cursor: onSelectZone ? 'pointer' : 'default', transition: 'fill-opacity 160ms' }}
                onClick={onSelectZone ? () => onSelectZone(item.id) : undefined}
              />
            );
          })}
        </Box>

        {zones.map((item) => {
          const [x, y] = centroid(item.polygon);

          return (
            <Box
              key={item.id}
              onClick={onSelectZone ? () => onSelectZone(item.id) : undefined}
              sx={{
                px: 0.75,
                py: 0.25,
                top: `${y}%`,
                left: `${x}%`,
                borderRadius: 0.75,
                position: 'absolute',
                whiteSpace: 'nowrap',
                typography: 'caption',
                transform: 'translate(-50%, -50%)',
                cursor: onSelectZone ? 'pointer' : 'default',
                color: 'text.primary',
                bgcolor: 'background.paper',
                boxShadow: (t) => t.customShadows?.z8,
                opacity: item.status === 'Paused' ? 0.6 : 1,
                fontWeight: item.id === selectedZoneId ? 'fontWeightBold' : 'fontWeightMedium',
              }}
            >
              {item.name}
            </Box>
          );
        })}
      </Box>

      {showLegend && (
        <Stack direction="row" spacing={2.5} flexWrap="wrap" useFlexGap sx={{ mt: 2, typography: 'caption', color: 'text.secondary' }}>
          {ZONE_TYPES.map((type) => (
            <Stack key={type.value} direction="row" spacing={0.75} alignItems="center">
              <Box sx={{ width: 12, height: 12, borderRadius: 0.5, bgcolor: `${type.color}.main`, opacity: 0.4, border: (t) => `1px solid ${t.palette[type.color].main}` }} />
              <Iconify icon={type.icon} width={14} />
              <span>{type.label}</span>
            </Stack>
          ))}
        </Stack>
      )}
    </Box>
  );
}

ZoneMap.propTypes = {
  zones: PropTypes.array,
  selectedZoneId: PropTypes.string,
  onSelectZone: PropTypes.func,
  height: PropTypes.number,
  showLegend: PropTypes.bool,
  sx: PropTypes.object,
};
