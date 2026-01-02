// src/pages/deals/DealDetailsPage.tsx
import {
  Box,
  Typography,
  Paper,
  Divider,
  TextField,
  Button,
  Chip,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import dealService from '../../api/dealService';
import type { Deal } from '../../api/dealService';

import DealActivityTimeline from '../../components/deals/DealActivityTimeline';

const DealDetailsPage = () => {
  const { id } = useParams();
  const [deal, setDeal] = useState<Deal | null>(null);
  const [note, setNote] = useState('');

  const loadDeal = async () => {
    if (!id) return;
    const data = await dealService.getDealById(id);
    setDeal(data);
  };

  useEffect(() => {
    loadDeal();
  }, [id]);

  const addNote = async () => {
    if (!id || !note.trim()) return;
    await dealService.addDealNote(id, note);
    setNote('');
    loadDeal();
  };

  if (!deal) return <Typography>Loading...</Typography>;

  return (
    <Box>
      <Typography variant="h4" mb={2}>
        Deal Details
      </Typography>

      <Paper sx={{ p: 2, mb: 2 }}>
        <Typography><b>Client:</b> {deal.clientName}</Typography>
        <Typography><b>Type:</b> {deal.dealType}</Typography>
        <Typography><b>Sector:</b> {deal.sector}</Typography>

        <Typography component="div">
          <b>Stage:</b> <Chip label={deal.stage} />
        </Typography>

        <Typography>
          <b>Deal Value:</b> {deal.dealValue ?? 'N/A'}
        </Typography>
      </Paper>

      {/* ✅ ACTIVITY TIMELINE */}
      <DealActivityTimeline activities={deal.activities || []} />

      <Divider sx={{ my: 2 }} />

      <Box>
        <Typography variant="h6">Notes</Typography>

        {deal.notes?.map((n, i) => (
          <Paper key={i} sx={{ p: 1, mt: 1 }}>
            <Typography>{n.note}</Typography>
            <Typography variant="caption">
              {n.addedBy} • {new Date(n.addedAt).toLocaleString()}
            </Typography>
          </Paper>
        ))}

        <TextField
          label="Add Note"
          fullWidth
          multiline
          rows={2}
          margin="normal"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        <Button variant="contained" onClick={addNote}>
          Add Note
        </Button>
      </Box>
    </Box>
  );
};

export default DealDetailsPage;
