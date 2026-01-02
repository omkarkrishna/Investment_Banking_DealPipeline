import {
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  Stack,
} from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DealNotesModal from './DealNotesModal';
import EditDealModal from './EditDealModal';
import UpdateDealValueModal from './UpdateDealValueModal';
import DeleteDealDialog from './DeleteDealDialog';
import type { Deal } from '../../api/dealService';

type Props = {
  deal: Deal;
  refreshDeals: () => void;
};

const DealCard = ({ deal, refreshDeals }: Props) => {
  const navigate = useNavigate();
  const role = localStorage.getItem('role');

  const [openNotes, setOpenNotes] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openValue, setOpenValue] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  return (
    <>
      <Card
        onClick={() => navigate(`/deals/${deal.id}`)} // ✅ NAVIGATION WORKS
        sx={{
          mb: 2,
          borderLeft: '6px solid #2563eb',
          cursor: 'pointer',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 10px 24px rgba(0,0,0,0.12)',
          },
        }}
      >
        <CardContent>
          <Typography fontWeight={600}>
            {deal.clientName}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {deal.dealType} • {deal.sector}
          </Typography>

          {role === 'ADMIN' && deal.dealValue && (
            <Chip
              label={`₹ ${deal.dealValue.toLocaleString()}`}
              color="primary"
              size="small"
              sx={{ mt: 1 }}
            />
          )}

          <Stack direction="row" spacing={1} mt={2} flexWrap="wrap">
            <Button
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                setOpenNotes(true);
              }}
            >
              Notes
            </Button>

            <Button
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                setOpenEdit(true);
              }}
            >
              Edit
            </Button>

            {role === 'ADMIN' && (
              <>
                <Button
                  size="small"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenValue(true);
                  }}
                >
                  Update Value
                </Button>

                <Button
                  size="small"
                  color="error"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenDelete(true);
                  }}
                >
                  Delete
                </Button>
              </>
            )}
          </Stack>
        </CardContent>
      </Card>

      <DealNotesModal
        open={openNotes}
        onClose={() => setOpenNotes(false)}
        deal={deal}
        refreshDeals={refreshDeals}
      />

      <EditDealModal
        open={openEdit}
        onClose={() => setOpenEdit(false)}
        deal={deal}
        refreshDeals={refreshDeals}
      />

      <UpdateDealValueModal
        open={openValue}
        onClose={() => setOpenValue(false)}
        deal={deal}
        refreshDeals={refreshDeals}
      />

      <DeleteDealDialog
        open={openDelete}
        onClose={() => setOpenDelete(false)}
        dealId={deal.id}
        refreshDeals={refreshDeals}
      />
    </>
  );
};

export default DealCard;
