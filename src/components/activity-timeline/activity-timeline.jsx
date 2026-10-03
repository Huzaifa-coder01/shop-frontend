import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Timeline from '@mui/lab/Timeline';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';

import { fDisplayDateTime } from 'src/utils/format-time';

const DEFAULT_DOT_COLOR_KEYWORDS = [
  { match: /frozen|cancelled|flagged/i, color: 'error' },
  { match: /closed|expired/i, color: 'warning' },
  { match: /requested/i, color: 'info' },
  { match: /completed|reached|contributed|fulfilled|paid|issued|created|generated|provisioned/i, color: 'success' },
];

// Generic activity/audit-log timeline reused across the admin panel's
// detail modals (Transactions, Virtual Cards, Funds, ...) — pass
// `dotColorKeywords` to override the action -> dot-colour heuristic for a
// module with different vocabulary, otherwise the defaults apply.
export function ActivityTimeline({ auditLog, dotColorKeywords = DEFAULT_DOT_COLOR_KEYWORDS }) {
  if (!auditLog?.length) return null;

  const getDotColor = (action) => dotColorKeywords.find(({ match }) => match.test(action))?.color || 'grey';

  return (
    <Timeline sx={{ p: 0, m: 0, '& .MuiTimelineItem-root:before': { flex: 0, padding: 0 } }}>
      {auditLog.map((event, index) => (
        <TimelineItem key={`${event.timestamp}-${event.action}`}>
          <TimelineOppositeContent sx={{ flex: 0.3, typography: 'caption', color: 'text.disabled' }}>{fDisplayDateTime(event.timestamp)}</TimelineOppositeContent>

          <TimelineSeparator>
            <TimelineDot color={getDotColor(event.action)} />
            {index < auditLog.length - 1 && <TimelineConnector />}
          </TimelineSeparator>

          <TimelineContent>
            <Box component="span" sx={{ typography: 'body2' }}>
              {event.action}
            </Box>
          </TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  );
}

ActivityTimeline.propTypes = {
  auditLog: PropTypes.arrayOf(
    PropTypes.shape({
      action: PropTypes.string.isRequired,
      actor: PropTypes.string,
      timestamp: PropTypes.string.isRequired,
    })
  ),
  dotColorKeywords: PropTypes.arrayOf(
    PropTypes.shape({
      match: PropTypes.instanceOf(RegExp).isRequired,
      color: PropTypes.string.isRequired,
    })
  ),
};
