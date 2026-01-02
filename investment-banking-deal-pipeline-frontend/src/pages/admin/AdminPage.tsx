import { Box, Paper, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import dealService from '../../api/dealService';
import type { Deal } from '../../api/dealService';

const AdminPage = () => {
  const [deals, setDeals] = useState<Deal[]>([]);

  useEffect(() => {
    loadDeals();
  }, []);

  const loadDeals = async () => {
    const data = await dealService.getDeals();
    setDeals(data);
  };

  const totalDeals = deals.length;
  const closedDeals = deals.filter(d => d.stage === 'CLOSED').length;
  const lostDeals = deals.filter(d => d.stage === 'LOST').length;
  const pipelineValue = deals.reduce(
    (sum, d) => sum + (d.dealValue || 0),
    0
  );

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Admin Dashboard
      </Typography>

      <Typography variant="body1" color="text.secondary" gutterBottom>
        Overview of system-wide deal performance
      </Typography>

      {/*  GRID  */}
      <Box
        mt={3}
        display="grid"
        gridTemplateColumns={{
          xs: '1fr',
          sm: '1fr 1fr',
          md: 'repeat(4, 1fr)',
        }}
        gap={3}
      >
        <StatCard title="Total Deals" value={totalDeals} />
        <StatCard title="Closed Deals" value={closedDeals} />
        <StatCard title="Lost Deals" value={lostDeals} />
        <StatCard
          title="Pipeline Value"
          value={`₹ ${pipelineValue.toLocaleString()}`}
        />
      </Box>
    </Box>
  );
};

const StatCard = ({ title, value }: { title: string; value: string | number }) => (
  <Paper
    elevation={2}
    sx={{
      p: 3,
      borderRadius: 3,
      transition: '0.2s',
      '&:hover': {
        boxShadow: 6,
      },
    }}
  >
    <Typography variant="subtitle2" color="text.secondary">
      {title}
    </Typography>
    <Typography variant="h5" fontWeight={700} sx={{ mt: 1 }}>
      {value}
    </Typography>
  </Paper>
);

export default AdminPage;
