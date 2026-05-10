import { useEffect, useState } from 'react';
import {
  Box, Typography, Button, MenuItem, Select,
  FormControl, Table, TableHead, TableRow,
  TableCell, TableBody, Dialog, DialogTitle,
  DialogContent, DialogActions, Alert, TextField
} from '@mui/material';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const darkInput = {
  '& .MuiOutlinedInput-root': {
    color: '#FFD700',
    bgcolor: '#1a1a1a',
    '& fieldset': { borderColor: '#B8860B' },
    '&:hover fieldset': { borderColor: '#FFD700' },
    '&.Mui-focused fieldset': { borderColor: '#FFD700', borderWidth: 2 },
  },
  '& .MuiInputLabel-root': { color: '#FFD700' },
  '& .MuiInputLabel-root.Mui-focused': { color: '#FFD700' },
  '& .MuiSelect-icon': { color: '#FFD700' },
  '& input': { color: '#FFD700' },
};

const EMPTY_FORM = { title: '', lead: '', assignedTo: '', dueDate: '', status: 'Pending' };

export default function Tasks() {
  const { token, user } = useAuth();
  const headers = { Authorization: `Bearer ${token}` };

  const [tasks, setTasks] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [leads, setLeads] = useState([]);
  const [users, setUsers] = useState([]);

  const fetchTasks = async () => {
    try {
      const { data } = await axios.get('https://mini-crm-backend-pr25.onrender.com/api/tasks', { headers });
      setTasks(data);
    } catch (err) { console.error(err); }
  };

  const fetchDropdowns = async () => {
    try {
      const [l, u] = await Promise.all([
        axios.get('https://mini-crm-backend-pr25.onrender.com/api/leads', { headers, params: { limit: 100 } }),
        axios.get('https://mini-crm-backend-pr25.onrender.com/api/users', { headers }),
      ]);
      setLeads(l.data.leads || []);
      setUsers(u.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchTasks(); fetchDropdowns(); }, []);

  const handleAdd = () => { setForm(EMPTY_FORM); setFormError(''); setOpen(true); };

  const handleSave = async () => {
    if (!form.title) { setFormError('Title is required'); return; }
    try {
      const sendData = {
        ...form,
        lead: form.lead || null,
        assignedTo: form.assignedTo || null,
      };
      await axios.post('https://mini-crm-backend-pr25.onrender.com/api/tasks', sendData, { headers });
      setOpen(false);
      fetchTasks();
    } catch (err) { setFormError(err.response?.data?.message || 'Error saving task'); }
  };

  const markDone = async (id) => {
    try {
      await axios.put(`https://mini-crm-backend-pr25.onrender.com/api/tasks/${id}`,
        { status: 'Done' }, { headers });
      fetchTasks();
    } catch (err) { console.error(err); }
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" mb={1} sx={{
        background: 'linear-gradient(90deg, #FFD700, #B8860B)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
      }}>
        Tasks
      </Typography>
      <Typography variant="body2" sx={{ color: '#666', mb: 3 }}>
        Manage your tasks
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Button onClick={handleAdd} sx={{
          background: 'linear-gradient(90deg, #B8860B, #FFD700)',
          color: '#000', fontWeight: 'bold', borderRadius: 2, px: 3,
          '&:hover': { background: 'linear-gradient(90deg, #FFD700, #B8860B)' },
        }}>
          + ADD TASK
        </Button>
      </Box>

      <Box sx={{ border: '1px solid #B8860B33', borderRadius: 2, overflow: 'hidden' }}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: '#1a1a1a' }}>
              {['Title', 'Lead', 'Assigned To', 'Due Date', 'Status', 'Actions'].map(h => (
                <TableCell key={h} sx={{ color: '#FFD700', fontWeight: 'bold', borderColor: '#B8860B33' }}>
                  {h}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {tasks.map((task, i) => (
              <TableRow key={task._id} sx={{
                bgcolor: i % 2 === 0 ? '#0f0f0f' : '#111',
                '&:hover': { bgcolor: '#1a1a00' },
              }}>
                <TableCell sx={{ color: '#fff', borderColor: '#B8860B22' }}>{task.title}</TableCell>
                <TableCell sx={{ color: '#ccc', borderColor: '#B8860B22' }}>{task.lead?.name || '—'}</TableCell>
                <TableCell sx={{ color: '#ccc', borderColor: '#B8860B22' }}>{task.assignedTo?.name || '—'}</TableCell>
                <TableCell sx={{ color: '#ccc', borderColor: '#B8860B22' }}>
                  {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '—'}
                </TableCell>
                <TableCell sx={{ borderColor: '#B8860B22' }}>
                  <Box sx={{
                    display: 'inline-block', px: 1.5, py: 0.3, borderRadius: 10,
                    bgcolor: task.status === 'Done' ? '#0a2a0a' : '#1a1a00',
                    color: task.status === 'Done' ? '#4caf50' : '#FFD700',
                    fontSize: 12, fontWeight: 'bold',
                  }}>
                    {task.status}
                  </Box>
                </TableCell>
                <TableCell sx={{ borderColor: '#B8860B22' }}>
                  {task.status !== 'Done' && task.assignedTo?._id === user?.id && (
                    <Button size="small" onClick={() => markDone(task._id)}
                      sx={{
                        background: 'linear-gradient(90deg, #0a2a0a, #1a4a1a)',
                        color: '#4caf50', fontWeight: 'bold', borderRadius: 2,
                        border: '1px solid #4caf5033',
                        '&:hover': { bgcolor: '#0a3a0a' },
                      }}>
                      ✓ Done
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
            {tasks.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ color: '#555', py: 4 }}>
                  No tasks found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Box>

      {/* Add Task Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <Box sx={{ height: 3, background: 'linear-gradient(90deg, #B8860B, #FFD700, #B8860B)' }} />
        <DialogTitle sx={{ color: '#FFD700', fontWeight: 'bold', fontSize: 18, borderBottom: '1px solid #B8860B33' }}>
          ➕ Add Task
        </DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, mt: 2 }}>
          {formError && <Alert severity="error" sx={{ bgcolor: '#1a0000', color: '#ff6b6b' }}>{formError}</Alert>}

          <Box>
            <Typography sx={{ color: '#FFD700', fontSize: 11, letterSpacing: 1.5, mb: 0.8, fontWeight: 'bold' }}>TITLE</Typography>
            <TextField fullWidth placeholder="Enter task title"
              value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
              sx={darkInput} />
          </Box>

          <Box>
            <Typography sx={{ color: '#FFD700', fontSize: 11, letterSpacing: 1.5, mb: 0.8, fontWeight: 'bold' }}>LEAD</Typography>
            <FormControl fullWidth sx={darkInput}>
              <Select value={form.lead} onChange={(e) => setForm({ ...form, lead: e.target.value })}
                sx={{ color: '#FFD700' }} displayEmpty
                MenuProps={{ PaperProps: { sx: { bgcolor: '#1a1a1a', border: '1px solid #B8860B' } } }}>
                <MenuItem value="" sx={{ color: '#555' }}>None</MenuItem>
                {leads.map(l => (
                  <MenuItem key={l._id} value={l._id} sx={{ color: '#FFD700', '&:hover': { bgcolor: '#B8860B22' } }}>
                    {l.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Box>
            <Typography sx={{ color: '#FFD700', fontSize: 11, letterSpacing: 1.5, mb: 0.8, fontWeight: 'bold' }}>ASSIGNED TO</Typography>
            <FormControl fullWidth sx={darkInput}>
              <Select value={form.assignedTo} onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
                sx={{ color: '#FFD700' }} displayEmpty
                MenuProps={{ PaperProps: { sx: { bgcolor: '#1a1a1a', border: '1px solid #B8860B' } } }}>
                <MenuItem value="" sx={{ color: '#555' }}>None</MenuItem>
                {users.map(u => (
                  <MenuItem key={u._id} value={u._id} sx={{ color: '#FFD700', '&:hover': { bgcolor: '#B8860B22' } }}>
                    {u.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Box>
            <Typography sx={{ color: '#FFD700', fontSize: 11, letterSpacing: 1.5, mb: 0.8, fontWeight: 'bold' }}>DUE DATE</Typography>
            <TextField fullWidth type="date"
              value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
              sx={{
                ...darkInput,
                '& input[type="date"]::-webkit-calendar-picker-indicator': { filter: 'invert(1)' },
              }} />
          </Box>

          <Box>
            <Typography sx={{ color: '#FFD700', fontSize: 11, letterSpacing: 1.5, mb: 0.8, fontWeight: 'bold' }}>STATUS</Typography>
            <FormControl fullWidth sx={darkInput}>
              <Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
                sx={{ color: '#FFD700' }}
                MenuProps={{ PaperProps: { sx: { bgcolor: '#1a1a1a', border: '1px solid #B8860B' } } }}>
                {['Pending', 'Done'].map(s => (
                  <MenuItem key={s} value={s} sx={{ color: '#FFD700', '&:hover': { bgcolor: '#B8860B22' } }}>{s}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </DialogContent>

        <DialogActions sx={{ borderTop: '1px solid #B8860B33', p: 2.5, gap: 1 }}>
          <Button onClick={() => setOpen(false)} sx={{
            background: 'linear-gradient(90deg, #2a2a2a, #333)',
            color: '#fff', fontWeight: 'bold', borderRadius: 2, px: 4,
            border: '1px solid #555',
            '&:hover': { border: '1px solid #B8860B', color: '#FFD700' },
          }}>CANCEL</Button>
          <Button onClick={handleSave} sx={{
            background: 'linear-gradient(90deg, #B8860B, #FFD700)',
            color: '#000', fontWeight: 'bold', borderRadius: 2, px: 4,
            '&:hover': { background: 'linear-gradient(90deg, #FFD700, #B8860B)' },
          }}>SAVE</Button>
        </DialogActions>
        <Box sx={{ height: 2, background: 'linear-gradient(90deg, transparent, #B8860B, transparent)' }} />
      </Dialog>
    </Box>
  );
}