import { DragDropContext } from '@hello-pangea/dnd';
import type { DropResult } from '@hello-pangea/dnd';
import { Box } from '@mui/material';
import KanbanColumn from './KanbanColumn';
import dealService from '../../api/dealService';
import type { Deal } from '../../api/dealService';

const STAGES = [
  'PROSPECT',
  'UNDER_EVALUATION',
  'TERMSHEET_SUBMITTED',
  'CLOSED',
  'LOST',
] as const;

type Stage = typeof STAGES[number];

type Props = {
  deals: Deal[];
  refreshDeals: () => Promise<void>;
};

const KanbanBoard = ({ deals, refreshDeals }: Props) => {
  const onDragEnd = async (result: DropResult) => {
    if (!result.destination) return;

    const dealId = result.draggableId;
    const sourceStage = result.source.droppableId as Stage;
    const destStage = result.destination.droppableId as Stage;

    if (sourceStage === 'LOST') return;
    if (sourceStage === destStage) return;

    await dealService.updateDealStage(dealId, destStage);
    await refreshDeals();
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Box display="flex" gap={3} overflow="auto">
        {STAGES.map(stage => (
          <KanbanColumn
            key={stage}
            title={stage}
            deals={deals.filter(d => d.stage === stage)}
            refreshDeals={refreshDeals}
          />
        ))}
      </Box>
    </DragDropContext>
  );
};

export default KanbanBoard;
