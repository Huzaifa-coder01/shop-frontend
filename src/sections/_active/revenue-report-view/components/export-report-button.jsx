import { toast } from 'sonner';

import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';

import { Iconify } from 'src/components/iconify';
import { usePopover, CustomPopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

export function ExportReportButton() {
  const popover = usePopover();

  const handleExport = (format) => {
    popover.onClose();
    toast(`Export as ${format.toUpperCase()} coming soon`);
  };

  return (
    <>
      <Button
        variant="contained"
        color="primary"
        startIcon={<Iconify icon="solar:download-minimalistic-bold" />}
        onClick={popover.onOpen}
      >
        Export
      </Button>

      <CustomPopover open={popover.open} anchorEl={popover.anchorEl} onClose={popover.onClose}>
        <MenuList>
          <MenuItem onClick={() => handleExport('csv')}>
            <Iconify icon="solar:file-text-bold" />
            Export as CSV
          </MenuItem>
          <MenuItem onClick={() => handleExport('pdf')}>
            <Iconify icon="solar:file-bold" />
            Export as PDF
          </MenuItem>
        </MenuList>
      </CustomPopover>
    </>
  );
}
