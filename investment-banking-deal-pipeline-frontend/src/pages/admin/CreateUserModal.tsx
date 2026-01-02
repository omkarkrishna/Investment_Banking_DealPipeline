import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
} from '@mui/material';
import { useState } from 'react';
import userService from '../../api/userService';

type CreateUserForm = {
  username: string;
  email: string;
  password: string;
  role: 'USER' | 'ADMIN';
};

type Props = {
  open: boolean;
  onClose: () => void;
  refresh: () => void;
};

const CreateUserModal = ({ open, onClose, refresh }: Props) => {
  const [form, setForm] = useState<CreateUserForm>({
    username: '',
    email: '',
    password: '',
    role: 'USER',
  });

  const handleCreate = async () => {
    await userService.createUser(form); // ✅ now matches type
    refresh();
    onClose();
    setForm({
      username: '',
      email: '',
      password: '',
      role: 'USER',
    });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>Create User</DialogTitle>

      <DialogContent>
        <TextField
          label="Username"
          fullWidth
          margin="dense"
          value={form.username}
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
        />

        <TextField
          label="Email"
          fullWidth
          margin="dense"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="dense"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <TextField
          select
          label="Role"
          fullWidth
          margin="dense"
          value={form.role}
          onChange={(e) =>
            setForm({
              ...form,
              role: e.target.value as 'USER' | 'ADMIN',
            })
          }
        >
          <MenuItem value="USER">USER</MenuItem>
          <MenuItem value="ADMIN">ADMIN</MenuItem>
        </TextField>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleCreate}>
          Create
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateUserModal;
