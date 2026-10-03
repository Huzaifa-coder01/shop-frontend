export const applySorting = (data, orderBy, order) => {
    if (!orderBy || !data?.length) return data;

    return [...data].sort((a, b) => {
        let aValue = a[orderBy];
        let bValue = b[orderBy];

        if (aValue == null) return order === 'asc' ? 1 : -1;
        if (bValue == null) return order === 'asc' ? -1 : 1;

        if (orderBy === 'balance' || typeof aValue === 'number') {
            aValue = Number(aValue) || 0;
            bValue = Number(bValue) || 0;
        } else if (orderBy === 'createdAt' || orderBy === 'updatedAt') {
            aValue = new Date(aValue).getTime();
            bValue = new Date(bValue).getTime();
        } else if (typeof aValue === 'string') {
            aValue = aValue.toLowerCase();
            bValue = bValue.toLowerCase();
        }

        if (aValue < bValue) {
            return order === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
            return order === 'asc' ? 1 : -1;
        }
        return 0;
    });
};

export const calculateSerialNumber = (page, rowsPerPage, index) => {
    return page * rowsPerPage + index + 1;
};

export const hasActiveFilters = (filters, defaultFilters) => {
    return Object.keys(defaultFilters).some(
        (key) => filters[key] !== defaultFilters[key]
    );
};

export const getStatusColor = (status) => {
    const statusColorMap = {
        active: 'success',
        inactive: 'error',
        pending: 'warning',
        banned: 'error',
        rejected: 'error',
    };
    return statusColorMap[status] || 'default';
};