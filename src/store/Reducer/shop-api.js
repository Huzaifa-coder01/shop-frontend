import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';

import {
  orderService,
  reportService,
  reviewService,
  bannerService,
  couponService,
  productService,
  messageService,
  homepageService,
  settingsService,
  customerService,
  categoryService,
  collectionService,
} from 'src/services';

// ----------------------------------------------------------------------
// Shop data layer (store + admin).
// Endpoints call the service layer through `queryFn`, giving the UI caching,
// loading/error flags and tag-based refetching. When the backend is ready,
// either swap service internals for HTTP calls or replace `queryFn` with
// `query` + `createCustomFetchBaseQuery()` — component code stays the same.
// ----------------------------------------------------------------------

const run = (fn) => async (arg) => {
  try {
    return { data: await fn(arg) };
  } catch (error) {
    return { error: { status: error.status ?? 500, message: error.message ?? 'Something went wrong' } };
  }
};

const TAGS = ['Product', 'Category', 'Collection', 'Order', 'Customer', 'Coupon', 'Review', 'Message', 'Banner', 'Homepage', 'Settings', 'Report'];

// Anything that changes sales or stock should refresh analytics too
const SALES_TAGS = ['Order', 'Product', 'Customer', 'Report'];

export const shopApi = createApi({
  reducerPath: 'shopApi',
  baseQuery: fakeBaseQuery(),
  tagTypes: TAGS,
  endpoints: (builder) => ({
    // Products
    getProducts: builder.query({ queryFn: run((args) => productService.list(args)), providesTags: ['Product'] }),
    getProduct: builder.query({ queryFn: run((id) => productService.get(id)), providesTags: (r, e, id) => [{ type: 'Product', id: String(id) }] }),
    createProduct: builder.mutation({ queryFn: run((data) => productService.create(data)), invalidatesTags: ['Product', 'Report'] }),
    updateProduct: builder.mutation({ queryFn: run(({ id, ...data }) => productService.update(id, data)), invalidatesTags: ['Product', 'Report'] }),
    bulkUpdateProducts: builder.mutation({ queryFn: run(({ ids, patch }) => productService.bulkUpdate(ids, patch)), invalidatesTags: ['Product', 'Report'] }),
    duplicateProduct: builder.mutation({ queryFn: run((id) => productService.duplicate(id)), invalidatesTags: ['Product', 'Report'] }),
    deleteProducts: builder.mutation({ queryFn: run((ids) => productService.remove(ids)), invalidatesTags: ['Product', 'Collection', 'Report'] }),

    // Categories
    getCategories: builder.query({ queryFn: run(() => categoryService.list()), providesTags: ['Category'] }),
    createCategory: builder.mutation({ queryFn: run((data) => categoryService.create(data)), invalidatesTags: ['Category'] }),
    updateCategory: builder.mutation({ queryFn: run(({ id, ...data }) => categoryService.update(id, data)), invalidatesTags: ['Category'] }),
    deleteCategory: builder.mutation({ queryFn: run((id) => categoryService.remove(id)), invalidatesTags: ['Category'] }),
    reorderCategories: builder.mutation({ queryFn: run((ids) => categoryService.reorder(ids)), invalidatesTags: ['Category'] }),

    // Collections
    getCollections: builder.query({ queryFn: run(() => collectionService.list()), providesTags: ['Collection'] }),
    createCollection: builder.mutation({ queryFn: run((data) => collectionService.create(data)), invalidatesTags: ['Collection'] }),
    updateCollection: builder.mutation({ queryFn: run(({ id, ...data }) => collectionService.update(id, data)), invalidatesTags: ['Collection', 'Report'] }),
    deleteCollection: builder.mutation({ queryFn: run((id) => collectionService.remove(id)), invalidatesTags: ['Collection'] }),
    reorderCollections: builder.mutation({ queryFn: run((ids) => collectionService.reorder(ids)), invalidatesTags: ['Collection'] }),

    // Orders
    getOrders: builder.query({ queryFn: run(() => orderService.list()), providesTags: ['Order'] }),
    getOrder: builder.query({ queryFn: run((id) => orderService.get(id)), providesTags: ['Order'] }),
    createOrder: builder.mutation({ queryFn: run((payload) => orderService.create(payload)), invalidatesTags: [...SALES_TAGS, 'Coupon'] }),
    updateOrderStatus: builder.mutation({ queryFn: run(({ id, status, note }) => orderService.updateStatus(id, status, note)), invalidatesTags: SALES_TAGS }),
    updateOrderPayment: builder.mutation({ queryFn: run(({ id, status }) => orderService.updatePayment(id, status)), invalidatesTags: ['Order', 'Report'] }),

    // Customers
    getCustomerSummary: builder.query({ queryFn: run(() => customerService.summary()), providesTags: ['Customer', 'Order'] }),
    getCustomers: builder.query({ queryFn: run(() => customerService.list()), providesTags: ['Customer'] }),
    getCustomer: builder.query({ queryFn: run((id) => customerService.get(id)), providesTags: ['Customer', 'Order'] }),
    updateCustomer: builder.mutation({ queryFn: run(({ id, ...data }) => customerService.update(id, data)), invalidatesTags: ['Customer'] }),

    // Coupons
    getCouponSummary: builder.query({ queryFn: run(() => couponService.summary()), providesTags: ['Coupon'] }),
    getCoupons: builder.query({ queryFn: run(() => couponService.list()), providesTags: ['Coupon'] }),
    createCoupon: builder.mutation({ queryFn: run((data) => couponService.create(data)), invalidatesTags: ['Coupon'] }),
    updateCoupon: builder.mutation({ queryFn: run(({ id, ...data }) => couponService.update(id, data)), invalidatesTags: ['Coupon'] }),
    deleteCoupon: builder.mutation({ queryFn: run((id) => couponService.remove(id)), invalidatesTags: ['Coupon'] }),
    validateCoupon: builder.mutation({ queryFn: run((args) => couponService.validate(args)) }),

    // Reviews
    getReviews: builder.query({ queryFn: run((args) => reviewService.list(args)), providesTags: ['Review'] }),
    createReview: builder.mutation({ queryFn: run((data) => reviewService.create(data)), invalidatesTags: ['Review'] }),
    setReviewStatus: builder.mutation({ queryFn: run(({ ids, status }) => reviewService.setStatus(ids, status)), invalidatesTags: ['Review'] }),
    deleteReviews: builder.mutation({ queryFn: run((ids) => reviewService.remove(ids)), invalidatesTags: ['Review'] }),

    // Messages & newsletter
    getMessages: builder.query({ queryFn: run(() => messageService.list()), providesTags: ['Message'] }),
    markMessageRead: builder.mutation({ queryFn: run((id) => messageService.markRead(id)), invalidatesTags: ['Message'] }),
    subscribeNewsletter: builder.mutation({ queryFn: run((email) => messageService.subscribe(email)), invalidatesTags: ['Message'] }),

    // Banners
    getBanners: builder.query({ queryFn: run(() => bannerService.list()), providesTags: ['Banner'] }),
    createBanner: builder.mutation({ queryFn: run((data) => bannerService.create(data)), invalidatesTags: ['Banner'] }),
    updateBanner: builder.mutation({ queryFn: run(({ id, ...data }) => bannerService.update(id, data)), invalidatesTags: ['Banner'] }),
    deleteBanner: builder.mutation({ queryFn: run((id) => bannerService.remove(id)), invalidatesTags: ['Banner'] }),

    // Homepage CMS
    getHomepage: builder.query({ queryFn: run(() => homepageService.get()), providesTags: ['Homepage'] }),
    updateHomepageSection: builder.mutation({
      queryFn: run(({ id, ...patch }) => homepageService.updateSection(id, patch)),
      // Optimistic update so toggles and edits feel instant in the CMS preview
      async onQueryStarted({ id, ...patch }, { dispatch, queryFulfilled }) {
        const result = dispatch(
          shopApi.util.updateQueryData('getHomepage', undefined, (draft) => {
            const section = draft.sections.find((s) => s.id === id);
            if (section) Object.assign(section, patch, patch.content ? { content: { ...section.content, ...patch.content } } : {});
          })
        );
        queryFulfilled.catch(result.undo);
      },
      invalidatesTags: ['Homepage'],
    }),
    reorderHomepage: builder.mutation({
      queryFn: run((ids) => homepageService.reorder(ids)),
      async onQueryStarted(ids, { dispatch, queryFulfilled }) {
        const result = dispatch(
          shopApi.util.updateQueryData('getHomepage', undefined, (draft) => {
            ids.forEach((id, index) => {
              const section = draft.sections.find((s) => s.id === id);
              if (section) section.order = index + 1;
            });
          })
        );
        queryFulfilled.catch(result.undo);
      },
      invalidatesTags: ['Homepage'],
    }),

    // Settings
    getSettings: builder.query({ queryFn: run(() => settingsService.get()), providesTags: ['Settings'] }),
    updateSettings: builder.mutation({ queryFn: run(({ group, values }) => settingsService.update(group, values)), invalidatesTags: ['Settings'] }),

    // Reports
    getDashboard: builder.query({ queryFn: run(() => reportService.getDashboard()), providesTags: ['Report'] }),
    getReport: builder.query({ queryFn: run((args) => reportService.getReport(args)), providesTags: ['Report'] }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useBulkUpdateProductsMutation,
  useDuplicateProductMutation,
  useDeleteProductsMutation,
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useReorderCategoriesMutation,
  useGetCollectionsQuery,
  useCreateCollectionMutation,
  useUpdateCollectionMutation,
  useDeleteCollectionMutation,
  useReorderCollectionsMutation,
  useGetOrdersQuery,
  useGetOrderQuery,
  useLazyGetOrderQuery,
  useCreateOrderMutation,
  useUpdateOrderStatusMutation,
  useUpdateOrderPaymentMutation,
  useGetCustomersQuery,
  useGetCustomerSummaryQuery,
  useGetCustomerQuery,
  useUpdateCustomerMutation,
  useGetCouponsQuery,
  useGetCouponSummaryQuery,
  useCreateCouponMutation,
  useUpdateCouponMutation,
  useDeleteCouponMutation,
  useValidateCouponMutation,
  useGetReviewsQuery,
  useCreateReviewMutation,
  useSetReviewStatusMutation,
  useDeleteReviewsMutation,
  useGetMessagesQuery,
  useMarkMessageReadMutation,
  useSubscribeNewsletterMutation,
  useGetBannersQuery,
  useCreateBannerMutation,
  useUpdateBannerMutation,
  useDeleteBannerMutation,
  useGetHomepageQuery,
  useUpdateHomepageSectionMutation,
  useReorderHomepageMutation,
  useGetSettingsQuery,
  useUpdateSettingsMutation,
  useGetDashboardQuery,
  useGetReportQuery,
} = shopApi;
