import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
import FormHelperText from '@mui/material/FormHelperText';

import { varAlpha } from 'src/theme/styles';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------
// Until a media API exists, images are resized in the browser and stored as
// compressed data URLs. Swap `fileToDataUrl` for an upload call later.
// ----------------------------------------------------------------------

const MAX_DIMENSION = 900;
const MAX_FILE_SIZE = 8 * 1024 * 1024;

export function fileToDataUrl(file, maxDimension = MAX_DIMENSION) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function ImageUploader({ value = [], onChange, multiple = true, maxFiles = 6, label = 'Images', helperText, error, ratio = '3 / 4', maxDimension }) {
  const [processing, setProcessing] = useState(false);
  const [rejection, setRejection] = useState('');
  const images = multiple ? value : value.slice(0, 1);
  const canAdd = multiple ? images.length < maxFiles : true;

  const onDrop = useCallback(
    async (accepted, rejected) => {
      setRejection(rejected.length ? 'Some files were skipped (images up to 8 MB only).' : '');
      if (!accepted.length) return;
      setProcessing(true);
      try {
        const urls = await Promise.all(accepted.map((file) => fileToDataUrl(file, maxDimension)));
        onChange(multiple ? [...images, ...urls].slice(0, maxFiles) : urls.slice(0, 1));
      } catch (err) {
        setRejection(err.message);
      } finally {
        setProcessing(false);
      }
    },
    [images, maxFiles, multiple, onChange, maxDimension]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple,
    disabled: !canAdd || processing,
    maxSize: MAX_FILE_SIZE,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
  });

  const remove = (index) => onChange(images.filter((_, i) => i !== index));
  const makePrimary = (index) => onChange([images[index], ...images.filter((_, i) => i !== index)]);

  return (
    <Stack spacing={1.5}>
      {canAdd && (
        <Box
          {...getRootProps()}
          sx={{
            p: 3,
            outline: 'none',
            cursor: 'pointer',
            borderRadius: 1.5,
            textAlign: 'center',
            border: (theme) => `1px dashed ${error ? theme.vars.palette.error.main : varAlpha(theme.vars.palette.grey['500Channel'], 0.32)}`,
            bgcolor: (theme) => (isDragActive ? varAlpha(theme.vars.palette.primary.mainChannel, 0.08) : varAlpha(theme.vars.palette.grey['500Channel'], 0.04)),
            transition: (theme) => theme.transitions.create(['background-color', 'border-color']),
            '&:hover, &:focus-visible': { borderColor: 'primary.main' },
          }}
        >
          <input {...getInputProps()} aria-label={`Upload ${label.toLowerCase()}`} />
          <Iconify icon="solar:gallery-add-bold-duotone" width={40} sx={{ color: 'primary.main', mb: 1 }} />
          <Typography variant="subtitle2">{isDragActive ? 'Drop images here' : `Drag & drop or click to upload ${label.toLowerCase()}`}</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            JPG, PNG or WEBP · up to 8 MB{multiple ? ` · max ${maxFiles} images` : ''}
          </Typography>
        </Box>
      )}

      {processing && <LinearProgress color="primary" aria-label="Processing images" />}

      {!!images.length && (
        <Box sx={{ display: 'grid', gap: 1.5, gridTemplateColumns: multiple ? 'repeat(auto-fill, minmax(96px, 1fr))' : 'minmax(0, 240px)' }}>
          {images.map((src, index) => (
            <Box key={`${index}-${src.slice(-16)}`} sx={{ position: 'relative', borderRadius: 1.5, overflow: 'hidden', aspectRatio: ratio, bgcolor: 'background.neutral' }}>
              <Box component="img" src={src} alt={`${label} ${index + 1}`} sx={{ width: 1, height: 1, objectFit: 'cover' }} />
              {multiple && index === 0 && <Chip label="Cover" size="small" color="primary" sx={{ position: 'absolute', left: 6, bottom: 6, height: 20, fontSize: 11 }} />}
              <Stack direction="row" spacing={0.5} sx={{ position: 'absolute', top: 4, right: 4 }}>
                {multiple && index > 0 && (
                  <Tooltip title="Make cover image">
                    <IconButton size="small" aria-label={`Make image ${index + 1} the cover`} onClick={() => makePrimary(index)} sx={overlayButtonSx}>
                      <Iconify icon="solar:star-bold" width={14} />
                    </IconButton>
                  </Tooltip>
                )}
                <Tooltip title="Remove">
                  <IconButton size="small" aria-label={`Remove image ${index + 1}`} onClick={() => remove(index)} sx={overlayButtonSx}>
                    <Iconify icon="mingcute:close-line" width={14} />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Box>
          ))}
        </Box>
      )}

      {(rejection || helperText) && <FormHelperText error={!!rejection || error}>{rejection || helperText}</FormHelperText>}
    </Stack>
  );
}

const overlayButtonSx = {
  p: 0.5,
  color: 'common.white',
  bgcolor: 'rgba(20, 16, 15, 0.56)',
  '&:hover': { bgcolor: 'rgba(20, 16, 15, 0.8)' },
};
