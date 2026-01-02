import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from '@mui/material';
import { useEffect, useState } from 'react';
import dealService from '../../api/dealService';
import type { Deal } from '../../api/dealService';

type Props = {
  open: boolean;
  onClose: () => void;
  deal: Deal;
  refreshDeals: () => void;
};

const EditDealModal = ({ open, onClose, deal, refreshDeals }: Props) => {
  const [form, setForm] = useState({
    dealType: '',
    sector: '',
  });

  useEffect(() => {
    if (open) {
      setForm({
        dealType: deal.dealType,
        sector: deal.sector,
      });
    }
  }, [open, deal]);

  const handleSave = async () => {
    await dealService.updateDeal(deal.id, form);
    await refreshDeals();
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>Edit Deal</DialogTitle>

      <DialogContent>
        <TextField
          label="Deal Type"
          fullWidth
          margin="dense"
          value={form.dealType}
          onChange={(e) =>
            setForm({ ...form, dealType: e.target.value })
          }
        />

        <TextField
          label="Sector"
          fullWidth
          margin="dense"
          value={form.sector}
          onChange={(e) =>
            setForm({ ...form, sector: e.target.value })
          }
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditDealModal;
