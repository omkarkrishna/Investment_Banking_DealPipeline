import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Chip,
  Switch,
} from '@mui/material';
import { useEffect, useState } from 'react';
import userService from '../../api/userService';
import type { User } from '../../types/User';
import CreateUserModal from './CreateUserModal';

const UserManagementPage = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [openCreate, setOpenCreate] = useState(false);

  const loadUsers = async () => {
    const data = await userService.getUsers();
    setUsers(data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const toggleStatus = async (user: User) => {
    await userService.updateUserStatus(user.id, !user.active);
    loadUsers();
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" mb={2}>
        <Typography variant="h4">User Management</Typography>
        <Button variant="contained" onClick={() => setOpenCreate(true)}>
          Create User
        </Button>
      </Box>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Username</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Role</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {users.map((u) => (
            <TableRow key={u.id}>
              <TableCell>{u.username}</TableCell>
              <TableCell>{u.email}</TableCell>
              <TableCell>
                <Chip
                  label={u.role}
                  color={u.role === 'ADMIN' ? 'primary' : 'default'}
                />
              </TableCell>
              <TableCell>
                <Chip
                  label={u.active ? 'Active' : 'Inactive'}
                  color={u.active ? 'success' : 'error'}
                />
              </TableCell>
              <TableCell>
                <Switch
                  checked={u.active}
                  onChange={() => toggleStatus(u)}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <CreateUserModal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        refresh={loadUsers}
      />
    </Box>
  );
};

export default UserManagementPage;
