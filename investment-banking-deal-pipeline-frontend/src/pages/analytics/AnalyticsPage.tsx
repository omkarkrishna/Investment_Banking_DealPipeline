import { Box, Typography, Paper, Divider } from '@mui/material';
import { useEffect, useState } from 'react';
import analyticsService from '../../api/analyticsService';
import type { AnalyticsResponse } from '../../api/analyticsService';


const AnalyticsPage = () => {
  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const role = localStorage.getItem('role');

  useEffect(() => {
    analyticsService.getAnalytics().then(setData);
  }, []);

  if (!data) {
    return <Typography>Loading analytics...</Typography>;
  }

  return (
    <Box>
      <Typography variant="h4" mb={3}>
        Analytics
      </Typography>

      {/* SUMMARY */}
      <Box display="flex" gap={2} mb={3}>
        <Paper sx={{ p: 2, flex: 1 }}>
          <Typography variant="h6">Won Deals</Typography>
          <Typography variant="h4" color="success.main">
            {data.wonDeals}
          </Typography>
        </Paper>

        <Paper sx={{ p: 2, flex: 1 }}>
          <Typography variant="h6">Lost Deals</Typography>
          <Typography variant="h4" color="error.main">
            {data.lostDeals}
          </Typography>
        </Paper>
      </Box>

      <Divider sx={{ my: 3 }} />

      {/* STAGE COUNTS */}
      <Typography variant="h6" mb={2}>
        Deals by Stage
      </Typography>

      <Box display="flex" gap={2} flexWrap="wrap">
        {Object.entries(data.stageCount).map(([stage, count]) => (
          <Paper key={stage} sx={{ p: 2, minWidth: 180 }}>
            <Typography>{stage}</Typography>
            <Typography variant="h5">{count}</Typography>
          </Paper>
        ))}
      </Box>

      {/* ADMIN ONLY */}
      {role === 'ADMIN' && (
        <>
          <Divider sx={{ my: 4 }} />

          <Typography variant="h6" mb={2}>
            Deal Value Insights (Admin Only)
          </Typography>

          <Box display="flex" gap={2}>
            <Paper sx={{ p: 2, flex: 1 }}>
              <Typography>Total Deal Value</Typography>
              <Typography variant="h5">
                ₹ {data.totalDealValue?.toLocaleString()}
              </Typography>
            </Paper>

            <Paper sx={{ p: 2, flex: 1 }}>
              <Typography>Average Deal Value</Typography>
              <Typography variant="h5">
                ₹ {data.averageDealValue?.toLocaleString()}
              </Typography>
            </Paper>
          </Box>
        </>
      )}
    </Box>
  );
};

export default AnalyticsPage;
