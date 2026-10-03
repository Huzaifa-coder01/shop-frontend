import { format, parse, isValid } from 'date-fns';

export const DATE_FORMAT_PRESETS = {
    ISO: 'yyyy-MM-dd',
    ISO_DATETIME: "yyyy-MM-dd'T'HH:mm:ss'Z'",
    US: 'MM/dd/yyyy',
    UK: 'dd/MM/yyyy',
    DISPLAY: 'dd MMM yyyy',
    DISPLAY_LONG: 'dd MMMM yyyy',
    DASH: 'dd-MM-yyyy',
    DASH_REVERSE: 'yyyy-MM-dd',
    SLASH: 'dd/MM/yyyy',
    YEAR_FIRST: 'yyyy/MM/dd',
    TIMESTAMP: 'yyyy-MM-dd HH:mm:ss',
};

export const DATE_RANGE_OUTPUT_FORMATS = {
    ARRAY: 'array',
    OBJECT: 'object',
    FLAT: 'flat',
};

export function formatDate(date, formatString = DATE_FORMAT_PRESETS.ISO) {
    if (!date) return null;

    try {
        if (date && typeof date === 'object' && typeof date.toDate === 'function') {
            date = date.toDate();
        }
        else if (typeof date === 'string') {
            date = new Date(date);
        }

        if (!isValid(date)) {
            console.warn('Invalid date provided to formatDate:', date);
            return null;
        }

        return format(date, formatString);
    } catch (error) {
        console.error('Error formatting date:', error);
        return null;
    }
}

export function formatDateRangeForAPI(
    dateRange,
    formatString = DATE_FORMAT_PRESETS.ISO,
    options = {}
) {
    const {
        startKey = 'startDate',
        endKey = 'endDate',
        includeTime = false,
        outputFormat = DATE_RANGE_OUTPUT_FORMATS.ARRAY,
    } = options;

    if (!dateRange) return null;

    const actualFormat = includeTime ? DATE_FORMAT_PRESETS.ISO_DATETIME : formatString;

    const startFormatted = dateRange.startDate
        ? formatDate(dateRange.startDate, actualFormat)
        : null;
    const endFormatted = dateRange.endDate
        ? formatDate(dateRange.endDate, actualFormat)
        : null;

    if (!startFormatted && !endFormatted) return null;

    switch (outputFormat) {
        case DATE_RANGE_OUTPUT_FORMATS.ARRAY:
            if (startFormatted && endFormatted) {
                return [startFormatted, endFormatted];
            }
            return startFormatted ? [startFormatted] : [endFormatted];

        case DATE_RANGE_OUTPUT_FORMATS.OBJECT:
            const objectResult = {};
            if (startFormatted) objectResult[startKey] = startFormatted;
            if (endFormatted) objectResult[endKey] = endFormatted;
            return objectResult;

        case DATE_RANGE_OUTPUT_FORMATS.FLAT:
            const flatResult = {};
            if (startFormatted) flatResult[startKey] = startFormatted;
            if (endFormatted) flatResult[endKey] = endFormatted;
            return flatResult;

        default:
            return [startFormatted, endFormatted].filter(Boolean);
    }
}

export function isDateObject(value) {
    if (!value) return false;

    if (value instanceof Date) return true;

    if (typeof value === 'object' && typeof value.toDate === 'function') return true;

    return false;
}

export function isDateRangeObject(value) {
    if (!value || typeof value !== 'object') return false;

    return 'startDate' in value || 'endDate' in value;
}

export function parseDate(dateString, formatString = DATE_FORMAT_PRESETS.ISO) {
    if (!dateString) return null;

    try {
        const parsedDate = parse(dateString, formatString, new Date());
        return isValid(parsedDate) ? parsedDate : null;
    } catch (error) {
        console.error('Error parsing date:', error);
        return null;
    }
}