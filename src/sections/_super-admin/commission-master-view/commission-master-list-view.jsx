import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import LinearProgress from '@mui/material/LinearProgress';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { paths } from 'src/routes/paths';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { FlexibleTableFiltersResult } from 'src/components/generic-table/table-filters-result';
import { FlexibleTableToolbar } from 'src/components/generic-table/table-toolbar';
import { StatusTabsFilterWrapper } from 'src/components/generic-table/tabs-filter-wrapper';
import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from 'src/components/snackbar';
import { TableEmptyRows, TableHeadCustom, TableNoData, TablePaginationCustom, useTable } from 'src/components/table';
import { useBoolean } from 'src/hooks/use-boolean';
import { useSetState } from 'src/hooks/use-set-state';
import { createFilterField } from 'src/components/generic-table/table-filter-fields';

import {
  COMMISSION_SCOPE_MAP,
  COMMISSION_STATE_OPTIONS,
  COMMISSION_TABLE_HEAD,
  COMMISSION_TYPE_OPTIONS,
  DEFAULT_DENSE,
  ENABLE_SORTING,
  SHOW_DENSE_TOGGLE,
  fPct,
  fUsd,
} from './commission-master-config';
import { CommissionDetailModal } from './components/commission-detail-modal';
import { CommissionMasterTableRow } from './components/commission-master-table-row';
import { CommissionRuleFormDialog } from './components/commission-master-form';
import { concludeFromModal, getCommissionItems, runCommissionAction } from './mocks/commission-register';
import { getCommissionRules, newRuleId, pushCommissionHistory, saveCommissionRules } from './mocks/mock-finance';

// ----------------------------------------------------------------------

const FILTER_FIELDS = [
  createFilterField.status({ key: 'type', label: 'Type', options: COMMISSION_TYPE_OPTIONS, showCounts: true }),
  createFilterField.search({ placeholder: 'Search by rule, scope, or who changed it...', size: 'small' }),
  createFilterField.select({ key: 'state', label: 'State', options: COMMISSION_STATE_OPTIONS, size: 'small' }),
];

const DEFAULT_FILTERS = FILTER_FIELDS.reduce((acc, field) => {
  acc[field.key] = field.defaultValue;
  return acc;
}, {});

function matchesFilters(item, filterState) {
  if (filterState.type !== 'all' && item.type !== filterState.type) return false;

  if (filterState.state !== 'all' && item.severity !== filterState.state) return false;

  if (filterState.search) {
    const query = filterState.search.toLowerCase();
    const haystack = `${item.id} ${item.name} ${item.subtitle} ${item.scope} ${item.updatedBy ?? ''}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }

  return true;
}

// ----------------------------------------------------------------------
// Commission Master is one register over the rules, their change
// history, the fees and tax on top, and the experiments testing the next
// rate. The list re-reads `getCommissionItems()` after every change, so
// saving a rule shows both the new rate and the history entry it wrote.
// ----------------------------------------------------------------------

export function CommissionMasterListView() {
  const table = useTable({ defaultOrderBy: 'name', defaultOrder: 'asc', defaultRowsPerPage: 10, defaultDense: DEFAULT_DENSE });
  const filters = useSetState(DEFAULT_FILTERS);

  const [isLoading, setIsLoading] = useState(true);
  const detailModal = useBoolean();
  const formDialog = useBoolean();

  const [selectedId, setSelectedId] = useState(null);
  const [editingRule, setEditingRule] = useState(null);

  // Bumped after every change so the register is composed again
  const [revision, setRevision] = useState(0);
  const refresh = useCallback(() => setRevision((value) => value + 1), []);

  const items = useMemo(() => getCommissionItems(), [revision]);

  const selected = useMemo(() => items.find((item) => item.id === selectedId) ?? null, [items, selectedId]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  const handleFilterChange = useCallback(
    (key, value) => {
      filters.setField(key, value);
      table.onResetPage();
    },
    [filters, table]
  );

  const handleRemoveFilter = useCallback(
    (key) => {
      filters.setField(key, DEFAULT_FILTERS[key]);
      table.onResetPage();
    },
    [filters, table]
  );

  const handleResetFilters = useCallback(() => {
    filters.onResetState();
    table.onResetPage();
  }, [filters, table]);

  const filteredData = useMemo(() => items.filter((item) => matchesFilters(item, filters.state)), [items, filters.state]);

  const totalRecords = filteredData.length;

  const paginatedData = useMemo(
    () => filteredData.slice(table.page * table.rowsPerPage, table.page * table.rowsPerPage + table.rowsPerPage),
    [filteredData, table.page, table.rowsPerPage]
  );

  const typeCounts = useMemo(() => {
    const counts = {};
    items.forEach((item) => {
      counts[item.type] = (counts[item.type] || 0) + 1;
    });
    return counts;
  }, [items]);

  const getTypeCount = useCallback((value) => (value === 'all' ? items.length : typeCounts[value] || 0), [items, typeCounts]);

  const typeFilterField = useMemo(() => FILTER_FIELDS.find((field) => field.type === 'status'), []);
  const toolbarFilterFields = useMemo(() => FILTER_FIELDS.filter((field) => field.type !== 'status'), []);

  const activeFilters = useMemo(() => {
    const list = [];

    toolbarFilterFields.forEach((field) => {
      const value = filters.state[field.key];

      if (field.key === 'search' && value) list.push({ ...field, value, isActive: true });
      if (field.key === 'state' && value !== 'all') list.push({ ...field, value, isActive: true });
    });

    if (filters.state.type !== 'all') {
      list.push({ ...typeFilterField, value: filters.state.type, isActive: true });
    }

    return list;
  }, [filters.state, toolbarFilterFields, typeFilterField]);

  const handleViewRow = useCallback(
    (row) => {
      setSelectedId(row.id);
      detailModal.onTrue();
    },
    [detailModal]
  );

  // Editing opens the rule form; everything else is handled by the register
  const handleAction = useCallback(
    (row) => {
      if (row.action === 'edit') {
        setEditingRule(row.raw);
        formDialog.onTrue();
        return;
      }

      const message = runCommissionAction(row);
      if (message) toast.success(message);
      refresh();
    },
    [formDialog, refresh]
  );

  const handleConclude = useCallback(
    (row) => {
      const message = concludeFromModal(row);
      if (message) toast.success(message);
      refresh();
    },
    [refresh]
  );

  const handleAddRule = useCallback(() => {
    setEditingRule(null);
    formDialog.onTrue();
  }, [formDialog]);

  // ----------------------------------------------------------------------
  // Saving a rule. One live rule per scope+target, otherwise the winning
  // rate would be ambiguous — the form shows the error we return here.
  // ----------------------------------------------------------------------
  const handleSaveRule = useCallback(
    (payload) => {
      const rules = getCommissionRules();

      const clashes = rules.some(
        (rule) =>
          rule.id !== editingRule?.id && rule.scopeType === payload.scopeType && rule.targetId === payload.targetId && rule.enabled && !rule.effectiveTo && !payload.effectiveTo
      );

      if (clashes) {
        const scopeLabel = COMMISSION_SCOPE_MAP[payload.scopeType]?.label ?? payload.scopeType;
        return { ok: false, error: `An open-ended ${scopeLabel} rule already covers ${payload.targetLabel}. Give one of them an end date.` };
      }

      const asText = (rule) => (rule.commissionType === 'percentage' ? fPct(rule.value) : fUsd(rule.value));

      if (editingRule) {
        saveCommissionRules(rules.map((rule) => (rule.id === editingRule.id ? { ...rule, ...payload } : rule)));

        if (payload.value !== editingRule.value) {
          pushCommissionHistory({
            ruleId: editingRule.id,
            scopeLabel: `${COMMISSION_SCOPE_MAP[payload.scopeType]?.short} · ${payload.targetLabel}`,
            field: 'Rate',
            from: asText(editingRule),
            to: asText(payload),
            effectiveFrom: payload.effectiveFrom,
            changedBy: 'Sarah Whitfield',
            note: payload.note,
          });
        }

        toast.success(`${payload.targetLabel} rule updated`);
      } else {
        const created = { ...payload, id: newRuleId(), createdBy: 'Sarah Whitfield' };
        saveCommissionRules([created, ...rules]);

        pushCommissionHistory({
          ruleId: created.id,
          scopeLabel: `${COMMISSION_SCOPE_MAP[created.scopeType]?.short} · ${created.targetLabel}`,
          field: 'Rule created',
          from: '—',
          to: asText(created),
          effectiveFrom: created.effectiveFrom,
          changedBy: 'Sarah Whitfield',
          note: created.note,
        });

        toast.success(`${created.targetLabel} rule created`);
      }

      refresh();
      return { ok: true };
    },
    [editingRule, refresh]
  );

  return (
    <>
      <Box sx={{ px: { xs: 2, md: 6 }, pb: 5, pt: 3, display: 'flex', flexDirection: 'column' }}>
        <CustomBreadcrumbs
          heading="Commission Master"
          links={[{ name: 'Dashboard', href: paths.superAdminDashboard.root }, { name: 'Commission Master' }]}
          action={
            <Button variant="contained" startIcon={<Iconify icon="mingcute:add-line" />} onClick={handleAddRule}>
              New Rule
            </Button>
          }
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        <Card>
          <StatusTabsFilterWrapper filterField={typeFilterField} value={filters.state.type} onChange={handleFilterChange} getCount={getTypeCount} />

          <FlexibleTableToolbar filterFields={toolbarFilterFields} filterValues={filters.state} onFilterChange={handleFilterChange} />

          {filters.canReset && (
            <FlexibleTableFiltersResult
              activeFilters={activeFilters}
              totalResults={totalRecords}
              onResetFilters={handleResetFilters}
              onRemoveFilter={handleRemoveFilter}
              sx={{ p: 2.5, pt: 0 }}
            />
          )}

          <Box sx={{ position: 'relative' }}>
            {isLoading && (
              <LinearProgress
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  zIndex: 9,
                }}
              />
            )}

            <Scrollbar>
              <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 1400 }}>
                <TableHeadCustom
                  order={table.order}
                  orderBy={table.orderBy}
                  headLabel={COMMISSION_TABLE_HEAD}
                  rowCount={paginatedData.length}
                  onSort={ENABLE_SORTING ? table.onSort : undefined}
                />

                <TableBody>
                  {!isLoading &&
                    paginatedData.map((row, index) => (
                      <CommissionMasterTableRow
                        key={row.id}
                        row={row}
                        serialNumber={table.page * table.rowsPerPage + index + 1}
                        onViewRow={() => handleViewRow(row)}
                        onActionRow={() => handleAction(row)}
                      />
                    ))}

                  {isLoading && <TableEmptyRows height={table.dense ? 56 : 76} emptyRows={table.rowsPerPage} />}

                  <TableNoData notFound={!isLoading && paginatedData.length === 0} />
                </TableBody>
              </Table>
            </Scrollbar>
          </Box>

          <TablePaginationCustom
            page={table.page}
            dense={table.dense}
            count={totalRecords}
            rowsPerPage={table.rowsPerPage}
            onPageChange={table.onChangePage}
            onChangeDense={SHOW_DENSE_TOGGLE ? table.onChangeDense : undefined}
            onRowsPerPageChange={table.onChangeRowsPerPage}
          />
        </Card>
      </Box>

      <CommissionDetailModal item={selected} open={detailModal.value} onClose={detailModal.onFalse} onAction={handleAction} onConclude={handleConclude} />

      <CommissionRuleFormDialog
        open={formDialog.value}
        mode={editingRule ? 'edit' : 'add'}
        initialValues={editingRule}
        onClose={formDialog.onFalse}
        onSave={handleSaveRule}
        onExited={() => setEditingRule(null)}
      />
    </>
  );
}
