import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from '@mui/material';
import dealService from '../../api/dealService';

type Props = {
  open: boolean;
  onClose: () => void;
  dealId: string;
  refreshDeals: () => void;
};

const DeleteDealDialog = ({ open, onClose, dealId, refreshDeals }: Props) => {
  const handleDelete = async () => {
    await dealService.deleteDeal(dealId);
    await refreshDeals();
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Delete Deal</DialogTitle>

      <DialogContent>
        <Typography>
          Are you sure you want to delete this deal? This action cannot be undone.
        </Typography>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          color="error"
          variant="contained"
          onClick={handleDelete}
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteDealDialog;
