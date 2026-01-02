import { Box, Paper, Typography } from '@mui/material';
import { Droppable, Draggable } from '@hello-pangea/dnd';
import DealCard from './DealCard';
import type { Deal } from '../../api/dealService';

type Props = {
  title: string;
  deals: Deal[];
  refreshDeals: () => void;
};

const KanbanColumn = ({ title, deals, refreshDeals }: Props) => {
  return (
    <Paper
      sx={{
        width: 300,
        p: 2,
        backgroundColor: '#f9fbff',
        border: '1px solid #e5e7eb',
        borderRadius: 3,
      }}
    >
      <Typography
        fontWeight={700}
        mb={2}
        sx={{ fontSize: 13, textTransform: 'uppercase' }}
      >
        {title.replace(/_/g, ' ')} ({deals.length})
      </Typography>

      <Droppable droppableId={title}>
        {(provided) => (
          <Box
            ref={provided.innerRef}
            {...provided.droppableProps}
            minHeight={140}
          >
            {deals.map((deal, index) => (
              <Draggable key={deal.id} draggableId={deal.id} index={index}>
                {(provided) => (
                  <Box
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    <DealCard
                      deal={deal}
                      refreshDeals={refreshDeals}
                    />
                  </Box>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </Box>
        )}
      </Droppable>
    </Paper>
  );
};

export default KanbanColumn;
