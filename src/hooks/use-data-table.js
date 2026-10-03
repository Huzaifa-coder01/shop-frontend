import { useCallback, useMemo, useState } from 'react';
import { useSetState } from 'src/hooks/use-set-state';
import { useTable } from 'src/components/table';
import { useDebouncedInput } from 'src/hooks/use-debounced-input';
import { FILTER_FIELD_TYPES } from 'src/components/generic-table/table-filter-fields';
import {
    formatDate,
    formatDateRangeForAPI,
    isDateObject,
    isDateRangeObject,
    DATE_RANGE_OUTPUT_FORMATS,
} from 'src/utils/date-formatter';

export function useDataTable({
    queryHook,
    defaultFilters = {},
    filterFields = [],
    defaultRowsPerPage = 10,
    defaultDense = false,
    debounceMs = 500,
    transformFilters = null,
    enableSearch = true,
    enablePagination = true,
    enableSorting = true,
    queryOptions = {},
}) {
    const table = useTable({ defaultRowsPerPage, defaultDense });

    const filters = useSetState(defaultFilters);

    const [currentPage, setCurrentPage] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(defaultRowsPerPage);

    const {
        displayValue: searchDisplayValue,
        debouncedValue: searchQuery,
        handleChange: handleSearchInputChange,
        reset: resetSearch,
    } = useDebouncedInput(
        defaultFilters.search || '',
        () => {
            setCurrentPage(0);
        },
        debounceMs
    );

    const transformFilterValue = useCallback((key, value, fieldConfig) => {
        if (!fieldConfig) return { [key]: value };

        if (fieldConfig.transformForAPI) {
            return fieldConfig.transformForAPI(value, key, fieldConfig);
        }

        switch (fieldConfig.type) {
            case FILTER_FIELD_TYPES.DATE:
                if (isDateObject(value)) {
                    const formatted = formatDate(value, fieldConfig.apiFormat);
                    return formatted ? { [key]: formatted } : {};
                }
                return { [key]: value };

            case FILTER_FIELD_TYPES.DATE_RANGE:
                if (isDateRangeObject(value)) {
                    const hasStartDate = value.startDate && isDateObject(value.startDate);
                    const hasEndDate = value.endDate && isDateObject(value.endDate);

                    if (!hasStartDate && !hasEndDate) return {};

                    const outputFormat = fieldConfig.outputFormat || DATE_RANGE_OUTPUT_FORMATS.ARRAY;

                    const formatted = formatDateRangeForAPI(value, fieldConfig.apiFormat, {
                        startKey: fieldConfig.startKey,
                        endKey: fieldConfig.endKey,
                        includeTime: fieldConfig.includeTime,
                        outputFormat,
                    });

                    if (!formatted) return {};

                    if (outputFormat === 'flat' || outputFormat === DATE_RANGE_OUTPUT_FORMATS.FLAT) {
                        return formatted;
                    }

                    return { [key]: formatted };
                }
                return {};

            default:
                return { [key]: value };
        }
    }, []);

    const queryParams = useMemo(() => {
        const baseParams = {
            ...(enablePagination && {
                page: currentPage,
                limit: itemsPerPage,
            }),
            ...(enableSearch && searchQuery && { search: searchQuery }),
        };

        const fieldConfigMap = filterFields.reduce((map, field) => {
            map[field.key] = field;
            return map;
        }, {});

        const filterParams = Object.entries(filters.state).reduce((acc, [key, value]) => {
            if (key === 'search') return acc;

            const defaultValue = defaultFilters[key];
            if (value === defaultValue || value === undefined || value === null || value === '') {
                return acc;
            }

            if (key === 'status' && value === 'all') {
                return acc;
            }

            const fieldConfig = fieldConfigMap[key];

            const transformedValue = transformFilterValue(key, value, fieldConfig);

            return { ...acc, ...transformedValue };
        }, {});

        const combinedParams = { ...baseParams, ...filterParams };

        return transformFilters ? transformFilters(combinedParams) : combinedParams;
    }, [
        currentPage,
        searchQuery,
        itemsPerPage,
        filters.state,
        defaultFilters,
        filterFields,
        transformFilters,
        transformFilterValue,
        enablePagination,
        enableSearch,
    ]);

    const {
        data: responseData,
        isLoading,
        isFetching,
        error,
        refetch,
    } = queryHook(queryParams, {
        refetchOnMountOrArgChange: 30,
        ...queryOptions,
    });

    const handleFilterChange = useCallback(
        (filterKey, value) => {
            filters.setState({ [filterKey]: value });
            setCurrentPage(0);
        },
        [filters]
    );

    const handleSearchChange = useCallback(
        (event) => {
            const value = event.target.value;

            handleSearchInputChange(event);

            filters.setState({ search: value });
        },
        [handleSearchInputChange, filters]
    );

    const handlePageChange = useCallback((event, newPage) => {
        setCurrentPage(newPage);
    }, []);

    const handleRowsPerPageChange = useCallback((event) => {
        setItemsPerPage(parseInt(event.target.value, 10));
        setCurrentPage(0);
    }, []);

    const handleResetPage = useCallback(() => {
        setCurrentPage(0);
    }, []);

    const handleRemoveFilter = useCallback(
        (filterKey) => {
            const defaultValue = defaultFilters[filterKey];
            filters.setState({ [filterKey]: defaultValue });

            if (filterKey === 'search') {
                resetSearch();
            }

            setCurrentPage(0);
        },
        [filters, defaultFilters, resetSearch]
    );

    const handleResetFilters = useCallback(() => {
        filters.setState(defaultFilters);
        resetSearch();
        setCurrentPage(0);
    }, [filters, defaultFilters, resetSearch]);

    const dataList = useMemo(
        () => responseData?.data || [],
        [responseData?.data]
    );

    const totalRecords = useMemo(
        () => responseData?.total_length || 0,
        [responseData?.total_length]
    );

    const meta = useMemo(
        () => responseData?.meta || {},
        [responseData?.meta]
    );

    const canReset = useMemo(() => {
        if (searchDisplayValue !== (defaultFilters.search || '')) {
            return true;
        }

        return Object.entries(filters.state).some(([key, value]) => {
            if (key === 'search') return false;

            const defaultValue = defaultFilters[key];
            return value !== defaultValue && value !== '' && value !== null && value !== undefined;
        });
    }, [filters.state, defaultFilters, searchDisplayValue]);

    const notFound = useMemo(
        () => !isLoading && !isFetching && dataList.length === 0,
        [isLoading, isFetching, dataList.length]
    );

    const activeFilters = useMemo(() => {
        const activeFiltersList = [];

        const searchField = filterFields.find((f) => f.key === 'search');
        if (searchField && searchDisplayValue && searchDisplayValue !== (defaultFilters.search || '')) {
            activeFiltersList.push({
                ...searchField,
                value: searchDisplayValue,
                isActive: true,
            });
        }

        filterFields.forEach((field) => {
            if (field.key === 'search') return;

            const value = filters.state[field.key];
            const defaultValue = defaultFilters[field.key];

            const isActive =
                value !== defaultValue &&
                value !== '' &&
                value !== null &&
                value !== undefined &&
                !(field.key === 'status' && value === 'all');

            if (isActive) {
                activeFiltersList.push({
                    ...field,
                    value,
                    isActive: true,
                });
            }
        });

        return activeFiltersList;
    }, [filters.state, filterFields, defaultFilters, searchDisplayValue]);

    return {
        table,
        filters,
        currentPage,
        itemsPerPage,
        searchQuery,
        searchDisplayValue,

        dataList,
        totalRecords,
        meta,
        isLoading,
        isFetching,
        error,
        refetch,

        canReset,
        notFound,
        activeFilters,

        handleSearchChange,
        handleFilterChange,
        handlePageChange,
        handleRowsPerPageChange,
        handleResetPage,
        handleRemoveFilter,
        handleResetFilters,

        enableSearch,
        enablePagination,
        enableSorting,
    };
}