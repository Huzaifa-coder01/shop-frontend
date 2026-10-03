import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Grid from '@mui/material/Unstable_Grid2';

import { EmptyContent } from 'src/components/empty-content';
import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom, TableNoData } from 'src/components/table';
import { fDisplayDate } from 'src/utils/format-time';

import { StatCard } from './stat-card';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  {
    id: 'booking',
    label: 'Booking',
    width: 180,
  },
  {
    id: 'rating',
    label: 'Rating',
    width: 150,
  },
  {
    id: 'comment',
    label: 'Review',
  },
  {
    id: 'date',
    label: 'Date',
    width: 160,
  },
];

// ----------------------------------------------------------------------

export function CustomerReviewsTab({ reviews = [] }) {
  const totalReviews = reviews.length;

  const averageRating = totalReviews
    ? reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0) /
      totalReviews
    : 0;

  const fiveStarReviews = reviews.filter(
    (review) => Number(review.rating) === 5
  ).length;

  const fourStarReviews = reviews.filter(
    (review) => Number(review.rating) === 4
  ).length;

  if (!reviews.length) {
    return (
      <Card>
        <EmptyContent
          filled
          title="No reviews found"
          description="This customer has not submitted any reviews yet."
          sx={{ py: 10 }}
        />
      </Card>
    );
  }

  return (
    <Stack spacing={3}>
      {/* Review Statistics */}
      <Grid container spacing={3}>
        <Grid xs={12} sm={6} md={3}>
          <StatCard
            title="Total Reviews"
            value={totalReviews}
            icon="solar:chat-round-line-bold"
            color="primary"
          />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <StatCard
            title="Average Rating"
            value={averageRating.toFixed(1)}
            icon="solar:star-bold"
            color="warning"
          />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <StatCard
            title="5 Star Reviews"
            value={fiveStarReviews}
            icon="solar:star-shine-bold"
            color="success"
          />
        </Grid>

        <Grid xs={12} sm={6} md={3}>
          <StatCard
            title="4 Star Reviews"
            value={fourStarReviews}
            icon="solar:star-bold"
            color="info"
          />
        </Grid>
      </Grid>

      {/* Reviews Table */}
      <Card>
        <CardHeader
          title="Customer Reviews"
          subheader={`${totalReviews} review${totalReviews !== 1 ? 's' : ''} submitted`}
        />

        <Scrollbar>
          <Table sx={{ minWidth: 800 }}>
            <TableHeadCustom
              headLabel={TABLE_HEAD}
              rowCount={reviews.length}
            />

            <TableBody>
              {reviews.map((review) => (
                <TableRow key={review._id} hover>
                  {/* Booking */}
                  <TableCell sx={{ whiteSpace: 'nowrap' }}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Box
                        sx={{
                          width: 36,
                          height: 36,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderRadius: 1,
                          bgcolor: 'primary.lighter',
                          color: 'primary.main',
                        }}
                      >
                        <Iconify
                          icon="solar:calendar-mark-bold"
                          width={19}
                        />
                      </Box>

                      <Box sx={{ typography: 'subtitle2' }}>
                        {review.booking || 'N/A'}
                      </Box>
                    </Stack>
                  </TableCell>

                  {/* Rating */}
                  <TableCell sx={{ whiteSpace: 'nowrap' }}>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Iconify
                          key={star}
                          icon={
                            star <= Number(review.rating)
                              ? 'solar:star-bold'
                              : 'solar:star-linear'
                          }
                          width={18}
                          sx={{
                            color:
                              star <= Number(review.rating)
                                ? 'warning.main'
                                : 'text.disabled',
                          }}
                        />
                      ))}

                      <Box
                        component="span"
                        sx={{
                          ml: 0.5,
                          typography: 'subtitle2',
                        }}
                      >
                        {review.rating || 0}/5
                      </Box>
                    </Stack>
                  </TableCell>

                  {/* Comment */}
                  <TableCell sx={{ minWidth: 300 }}>
                    <Box
                      sx={{
                        typography: 'body2',
                        color: 'text.secondary',
                        lineHeight: 1.6,
                      }}
                    >
                      {review.comment || 'No comment provided'}
                    </Box>
                  </TableCell>

                  {/* Date */}
                  <TableCell sx={{ whiteSpace: 'nowrap' }}>
                    {review.date ? fDisplayDate(review.date) : 'N/A'}
                  </TableCell>
                </TableRow>
              ))}

              <TableNoData notFound={reviews.length === 0} />
            </TableBody>
          </Table>
        </Scrollbar>
      </Card>
    </Stack>
  );
}

CustomerReviewsTab.propTypes = {
  reviews: PropTypes.array,
};