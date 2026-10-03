import Button from '@mui/material/Button';
import { toast } from 'sonner';
import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function ExportSingleReportButton() {
  const handleExport = () => {
    toast.success(`Export coming soon`);
  };

  return (
    <>
      <Button variant="contained" color="primary" startIcon={<Iconify icon="solar:download-minimalistic-bold" />} onClick={handleExport}>
        Export
      </Button>
    </>
  );
}
