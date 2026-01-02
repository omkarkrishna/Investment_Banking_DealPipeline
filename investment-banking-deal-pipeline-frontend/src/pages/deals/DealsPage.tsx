import { Box, Button, Typography, Paper } from '@mui/material';
import { useEffect, useState } from 'react';
import dealService from '../../api/dealService';
import type { Deal } from '../../api/dealService';
import KanbanBoard from '../../components/kanban/KanbanBoard';
import CreateDealModal from '../../components/kanban/CreateDealModal';

const DealsPage = () => {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [openCreate, setOpenCreate] = useState(false);

  const refreshDeals = async () => {
    const data = await dealService.getDeals();
    setDeals(data);
  };

  useEffect(() => {
    refreshDeals();
  }, []);

  return (
    <Box>
      <Paper
        sx={{
          p: 3,
          mb: 3,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderRadius: 3,
        }}
      >
        <Box>
          <Typography variant="h4">Deal Pipeline</Typography>
          <Typography color="text.secondary">
            Track investment opportunities across lifecycle stages
          </Typography>
        </Box>

        <Button variant="contained" onClick={() => setOpenCreate(true)}>
          + Create Deal
        </Button>
      </Paper>

      <KanbanBoard deals={deals} refreshDeals={refreshDeals} />

      <CreateDealModal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        refreshDeals={refreshDeals}
      />
    </Box>
  );
};

export default DealsPage;
