import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Stack,
} from '@mui/material';
import { useState } from 'react';
import dealService from '../../api/dealService';

type Props = {
  open: boolean;
  onClose: () => void;
  refreshDeals: () => void;
};

const CreateDealModal = ({ open, onClose, refreshDeals }: Props) => {
  const [clientName, setClientName] = useState('');
  const [dealType, setDealType] = useState('');
  const [sector, setSector] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    setLoading(true);
    try {
      await dealService.createDeal({
        clientName,
        dealType,
        sector,
      });
      refreshDeals();
      onClose();
      setClientName('');
      setDealType('');
      setSector('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Create New Deal</DialogTitle>

      <DialogContent>
        <Stack spacing={2} mt={1}>
          <TextField
            label="Client Name"
            fullWidth
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
          />

          <TextField
            label="Deal Type"
            select
            fullWidth
            value={dealType}
            onChange={(e) => setDealType(e.target.value)}
          >
            <MenuItem value="M&A">M&A</MenuItem>
            <MenuItem value="IPO">IPO</MenuItem>
            <MenuItem value="Debt">Debt</MenuItem>
            <MenuItem value="Equity">Equity</MenuItem>
          </TextField>

          <TextField
            label="Sector"
            select
            fullWidth
            value={sector}
            onChange={(e) => setSector(e.target.value)}
          >
            <MenuItem value="Manufacturing">Manufacturing</MenuItem>
            <MenuItem value="Technology">Technology</MenuItem>
            <MenuItem value="Healthcare">Healthcare</MenuItem>
            <MenuItem value="Finance">Finance</MenuItem>
          </TextField>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          onClick={handleCreate}
          disabled={loading || !clientName || !dealType || !sector}
        >
          Create Deal
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateDealModal;
