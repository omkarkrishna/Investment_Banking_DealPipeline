import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from '@mui/material';
import { useState } from 'react';
import dealService from '../../api/dealService';
import type { Deal } from '../../api/dealService';

type Props = {
  open: boolean;
  onClose: () => void;
  deal: Deal;
  refreshDeals: () => void;
};

const UpdateDealValueModal = ({ open, onClose, deal, refreshDeals }: Props) => {
  const [value, setValue] = useState(deal.dealValue || 0);

  const handleUpdate = async () => {
    await dealService.updateDealValue(deal.id, Number(value));
    await refreshDeals();
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Update Deal Value</DialogTitle>

      <DialogContent>
        <TextField
          label="Deal Value"
          type="number"
          fullWidth
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleUpdate}>
          Update
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UpdateDealValueModal;
