import { DATE_FORMAT_PRESETS, DATE_RANGE_OUTPUT_FORMATS } from 'src/utils/date-formatter';

export const FILTER_FIELD_TYPES = {
    SEARCH: 'search',
    STATUS: 'status',
    DATE: 'date',
    DATE_RANGE: 'dateRange',
    SELECT: 'select',
    MULTI_SELECT: 'multiSelect',
    CUSTOM: 'custom',
};

export const createFilterField = {
    search: (config = {}) => ({
        type: FILTER_FIELD_TYPES.SEARCH,
        key: 'search',
        label: 'Search',
        placeholder: 'Search...',
        defaultValue: '',
        ...config,
    }),

    status: (config = {}) => ({
        type: FILTER_FIELD_TYPES.STATUS,
        key: 'status',
        label: 'Status',
        defaultValue: 'all',
        options: [{ value: 'all', label: 'All' }],
        showCounts: true,
        ...config,
    }),

    date: (config = {}) => ({
        type: FILTER_FIELD_TYPES.DATE,
        key: 'date',
        label: 'Date',
        placeholder: 'Select date',
        defaultValue: null,
        displayFormat: DATE_FORMAT_PRESETS.UK,
        pickerFormat: 'DD/MM/YYYY',
        apiFormat: DATE_FORMAT_PRESETS.ISO,
        ...config,
    }),

    dateRange: (config = {}) => ({
        type: FILTER_FIELD_TYPES.DATE_RANGE,
        key: 'dateRange',
        label: 'Date Range',
        startKey: 'startDate',
        endKey: 'endDate',
        startLabel: 'Start Date',
        endLabel: 'End Date',
        defaultValue: { startDate: null, endDate: null },
        displayFormat: DATE_FORMAT_PRESETS.UK,
        pickerFormat: 'DD/MM/YYYY',
        apiFormat: DATE_FORMAT_PRESETS.ISO,
        outputFormat: DATE_RANGE_OUTPUT_FORMATS.FLAT,
        includeTime: false,
        ...config,
    }),

    select: (config = {}) => ({
        type: FILTER_FIELD_TYPES.SELECT,
        key: config.key || 'select',
        label: config.label || 'Select',
        placeholder: config.placeholder || 'Choose option',
        defaultValue: 'all',
        options: [],
        ...config,
    }),

    multiSelect: (config = {}) => ({
        type: FILTER_FIELD_TYPES.MULTI_SELECT,
        key: config.key || 'multiSelect',
        label: config.label || 'Multi Select',
        placeholder: config.placeholder || 'Choose options',
        defaultValue: [],
        options: [],
        ...config,
    }),

    custom: (config = {}) => ({
        type: FILTER_FIELD_TYPES.CUSTOM,
        key: config.key,
        label: config.label,
        defaultValue: config.defaultValue,
        component: config.component,
        formatter: config.formatter,
        transformForAPI: config.transformForAPI,
        ...config,
    }),
};

export { DATE_FORMAT_PRESETS, DATE_RANGE_OUTPUT_FORMATS };
