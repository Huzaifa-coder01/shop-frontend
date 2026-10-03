import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Rating from '@mui/material/Rating';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import LinearProgress from '@mui/material/LinearProgress';

import { initials, fShopDate } from 'src/utils/formatters';

import { toast } from 'src/components/snackbar';
import { Form, Field } from 'src/components/hook-form';
import { EmptyState } from 'src/components/shop/common';

import { useCreateReviewMutation } from 'src/store/Reducer/shop-api';

const ReviewSchema = zod.object({
  customerName: zod.string().trim().min(2, 'Please enter your name'),
  rating: zod.number().min(1, 'Please choose a rating'),
  comment: zod.string().trim().min(10, 'Please write at least 10 characters').max(600),
});

function ReviewForm({ productId }) {
  const [createReview] = useCreateReviewMutation();
  const methods = useForm({ resolver: zodResolver(ReviewSchema), defaultValues: { customerName: '', rating: 0, comment: '' } });

  const onSubmit = methods.handleSubmit(async (values) => {
    const result = await createReview({ ...values, productId });
    if (result.error) {
      toast.error(result.error.message);
      return;
    }
    toast.success('Thank you for your review!', { description: 'It will appear once approved by our team.' });
    methods.reset();
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">Write a review</Typography>
        <Box>
          <Typography variant="body2" component="label" id="review-rating-label" sx={{ color: 'text.secondary' }}>
            Your rating
          </Typography>
          <Field.Rating name="rating" aria-labelledby="review-rating-label" />
        </Box>
        <Field.Text name="customerName" label="Your name" />
        <Field.Text name="comment" label="Your review" multiline minRows={3} />
        <LoadingButton type="submit" variant="contained" color="primary" loading={methods.formState.isSubmitting} sx={{ alignSelf: 'flex-start' }}>
          Submit review
        </LoadingButton>
      </Stack>
    </Form>
  );
}

export function ProductReviews({ product, reviews }) {
  const average = reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : product.rating;
  const distribution = [5, 4, 3, 2, 1].map((star) => ({ star, count: reviews.filter((r) => r.rating === star).length }));

  return (
    <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '320px 1fr' } }}>
      <Stack spacing={3}>
        <Stack alignItems="center" spacing={0.5} sx={{ p: 3, borderRadius: 2, bgcolor: 'background.neutral' }}>
          <Typography variant="h2" component="p">
            {average.toFixed(1)}
          </Typography>
          <Rating value={average} precision={0.1} readOnly aria-label={`Average rating ${average.toFixed(1)} out of 5`} />
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            Based on {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
          </Typography>
          <Stack spacing={0.75} sx={{ width: 1, pt: 2 }}>
            {distribution.map(({ star, count }) => (
              <Stack key={star} direction="row" alignItems="center" spacing={1}>
                <Typography variant="caption" sx={{ width: 42 }}>
                  {star} star
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={reviews.length ? (count / reviews.length) * 100 : 0}
                  color="secondary"
                  sx={{ flexGrow: 1, height: 6, borderRadius: 1 }}
                  aria-label={`${count} ${star} star reviews`}
                />
                <Typography variant="caption" sx={{ width: 20, textAlign: 'right' }}>
                  {count}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Stack>
        <ReviewForm productId={product.id} />
      </Stack>

      <Box>
        {reviews.length ? (
          <Stack divider={<Divider sx={{ borderStyle: 'dashed' }} />} spacing={2.5}>
            {reviews.map((review) => (
              <Stack key={review.id} direction="row" spacing={2} component="article">
                <Avatar sx={{ bgcolor: 'primary.lighter', color: 'primary.dark', fontWeight: 700 }}>{initials(review.customerName)}</Avatar>
                <Box>
                  <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap">
                    <Typography variant="subtitle2">{review.customerName}</Typography>
                    <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                      {fShopDate(review.date)}
                    </Typography>
                  </Stack>
                  <Rating value={review.rating} readOnly size="small" aria-label={`Rated ${review.rating} out of 5`} />
                  <Typography variant="body2" sx={{ mt: 0.5 }}>
                    {review.comment}
                  </Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
        ) : (
          <EmptyState compact icon="solar:chat-round-like-linear" title="No reviews yet" description="Be the first to share your thoughts on this fabric." />
        )}
      </Box>
    </Box>
  );
}
