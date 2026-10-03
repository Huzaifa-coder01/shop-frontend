import { createApi } from '@reduxjs/toolkit/query/react';
import { createCustomFetchBaseQuery } from '../baseQuery';
import { API_ROUTES } from '../apiRoutes';

export const sampleApi = createApi({
  reducerPath: 'sampleApi',
  baseQuery: createCustomFetchBaseQuery(),
  tagTypes: ['Sample'],

  endpoints: (builder) => ({
    getSamples: builder.query({
      query: ({ search = '', page = 0, status = '', date, limit = 10, timePeriod = 'all', transactionType = 'all', startDate, endDate }) => {
        const params = {
          page: page + 1,
          limit,
        };

        if (search) params.keyword = search;
        if (timePeriod && timePeriod !== 'all') params.timePeriod = timePeriod;
        if (transactionType && transactionType !== 'all') params.transactionType = transactionType;
        if (status) params.status = status;
        if (date) params.date = date;
        if (startDate) params.startDate = startDate;
        if (endDate) params.endDate = endDate;

        return {
          url: API_ROUTES.SAMPLES,
          method: 'GET',
          params,
        };
      },
      transformResponse: (res) => ({
        total_length: res?.meta?.totalRecords || 0,
        data: res?.data || [],
        meta: res?.meta || {},
      }),
      providesTags: (result) =>
        result?.data
          ? [
            ...result.data.map(({ _id }) => ({ type: 'Sample', id: _id })),
            { type: 'Sample', id: 'LIST' },
          ]
          : [{ type: 'Sample', id: 'LIST' }],
    }),

    addSample: builder.mutation({
      query: (newSample) => ({
        url: API_ROUTES.SAMPLES,
        method: 'POST',
        body: newSample,
      }),
      invalidatesTags: [{ type: 'Sample', id: 'LIST' }],
    }),

    updateSample: builder.mutation({
      query: ({ id, ...updatedSample }) => ({
        url: API_ROUTES.SAMPLES_BY_ID(id),
        method: 'PUT',
        body: updatedSample,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Sample', id },
        { type: 'Sample', id: 'LIST' },
      ],
    }),

    deleteSample: builder.mutation({
      query: (id) => ({
        url: API_ROUTES.SAMPLES_BY_ID(id),
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'Sample', id },
        { type: 'Sample', id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useGetSamplesQuery,
  useAddSampleMutation,
  useUpdateSampleMutation,
  useDeleteSampleMutation,
} = sampleApi;
