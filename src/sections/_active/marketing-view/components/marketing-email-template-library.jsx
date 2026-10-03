import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { GenericTableRowActions } from 'src/components/generic-table/table-row-actions';
import { Iconify } from 'src/components/iconify';
import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';
import { fDisplayDateTime } from 'src/utils/format-time';

import { EMAIL_TEMPLATE_STATUS_COLOR } from '../marketing-config';

// ----------------------------------------------------------------------

const TEMPLATE_TABLE_HEAD = [
  { id: 'name', label: 'Template', minWidth: 220 },
  { id: 'category', label: 'Category', width: 150 },
  { id: 'subject', label: 'Subject line', minWidth: 280 },
  { id: 'status', label: 'Status', width: 130 },
  { id: 'updatedAt', label: 'Last edited', minWidth: 190 },
  { id: 'action', label: 'Actions', width: 150 },
];

// ----------------------------------------------------------------------
// The template library that backs the campaigns above it. Kept on the same
// screen so an admin can fix a template's copy and send it without
// navigating away — the editor itself lives in
// marketing-email-template-editor.jsx.
// ----------------------------------------------------------------------

export function MarketingEmailTemplateLibrary({ templates, onCreate, onEdit, onDuplicate, onDelete }) {
  return (
    <Card>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems={{ xs: 'stretch', md: 'center' }} justifyContent="space-between" sx={{ p: 2.5 }}>
        <Box>
          <Typography variant="h6" sx={{ mb: 0.5 }}>
            Template library
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Write the email once with merge tags, publish it, then point any number of campaigns at it.
          </Typography>
        </Box>

        <Button color="primary" variant="contained" startIcon={<Iconify icon="mingcute:add-line" />} onClick={onCreate} sx={{ flexShrink: 0 }}>
          New template
        </Button>
      </Stack>

      <Scrollbar>
        <Table size="medium" sx={{ minWidth: 1100 }}>
          <TableHeadCustom headLabel={TEMPLATE_TABLE_HEAD} />

          <TableBody>
            {templates.map((template) => (
              <TableRow key={template.id} hover tabIndex={-1}>
                <TableCell>
                  <Stack sx={{ minWidth: 0 }}>
                    <Typography variant="subtitle2" noWrap>
                      {template.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {template.id} · {template.updatedBy}
                    </Typography>
                  </Stack>
                </TableCell>

                <TableCell sx={{ whiteSpace: 'nowrap' }}>{template.category}</TableCell>

                <TableCell>
                  <Tooltip title={template.subject} placement="top" arrow>
                    <Typography variant="body2" sx={{ maxWidth: 320 }} noWrap>
                      {template.subject}
                    </Typography>
                  </Tooltip>
                </TableCell>

                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  <Label variant="soft" color={EMAIL_TEMPLATE_STATUS_COLOR[template.status] || 'default'}>
                    {template.status}
                  </Label>
                </TableCell>

                <TableCell sx={{ whiteSpace: 'nowrap' }}>{fDisplayDateTime(template.updatedAt)}</TableCell>

                <TableCell>
                  <GenericTableRowActions
                    actions={[
                      { key: 'edit', icon: 'solar:pen-bold', tooltip: 'Edit template', onClick: () => onEdit(template) },
                      { key: 'duplicate', icon: 'solar:copy-bold', tooltip: 'Duplicate template', onClick: () => onDuplicate(template) },
                      {
                        key: 'delete',
                        icon: 'solar:trash-bin-trash-bold',
                        tooltip: 'Delete template',
                        color: 'error',
                        onClick: () => onDelete(template),
                      },
                    ]}
                  />
                </TableCell>
              </TableRow>
            ))}

            {!templates.length && (
              <TableRow>
                <TableCell colSpan={TEMPLATE_TABLE_HEAD.length}>
                  <Box sx={{ py: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 1 }}>
                    <Iconify icon="solar:letter-linear" width={32} sx={{ color: 'text.disabled' }} />
                    <Typography variant="subtitle1">No templates yet</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Create a template to start building email campaigns.
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Scrollbar>
    </Card>
  );
}

MarketingEmailTemplateLibrary.propTypes = {
  templates: PropTypes.array.isRequired,
  onCreate: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDuplicate: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
