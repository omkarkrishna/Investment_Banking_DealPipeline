import { Box, Typography, Paper } from '@mui/material';
import type { DealActivity } from '../../api/dealService';

type Props = {
  activities: DealActivity[];
};

const DealActivityTimeline = ({ activities }: Props) => {
  if (!activities || activities.length === 0) {
    return (
      <Typography color="text.secondary" mt={2}>
        No activity recorded yet.
      </Typography>
    );
  }

  return (
    <Box mt={2}>
      <Typography variant="h6" gutterBottom>
        Activity Timeline
      </Typography>

      {activities.map((a, i) => (
        <Paper key={i} sx={{ p: 1.5, mb: 1 }}>
          <Typography>{a.message}</Typography>
          <Typography variant="caption" color="text.secondary">
            {a.performedBy} • {new Date(a.timestamp).toLocaleString()}
          </Typography>
        </Paper>
      ))}
    </Box>
  );
};

export default DealActivityTimeline;
