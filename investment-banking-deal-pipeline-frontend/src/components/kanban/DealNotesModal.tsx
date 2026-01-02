import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  Divider,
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

const DealNotesModal = ({ open, onClose, deal, refreshDeals }: Props) => {
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAddNote = async () => {
    if (!note.trim()) return;

    setLoading(true);
    await dealService.addDealNote(deal.id, note);
    setNote('');
    await refreshDeals();
    setLoading(false);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        Deal Notes — {deal.clientName}
      </DialogTitle>

      <DialogContent>
        {deal.notes?.length ? (
          deal.notes.map((n, index) => (
            <Box key={index} mb={2}>
              <Typography>{n.note}</Typography>
              <Typography variant="caption" color="text.secondary">
                {n.addedBy} • {new Date(n.addedAt).toLocaleString()}
              </Typography>
              <Divider sx={{ mt: 1 }} />
            </Box>
          ))
        ) : (
          <Typography color="text.secondary">
            No notes yet
          </Typography>
        )}

        <Box mt={2}>
          <TextField
            label="Add note"
            fullWidth
            multiline
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Close</Button>
        <Button
          variant="contained"
          onClick={handleAddNote}
          disabled={loading}
        >
          Add Note
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DealNotesModal;
