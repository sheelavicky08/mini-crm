import { useEffect, useState } from 'react';
import {
  Box, Typography, Button, TextField, MenuItem, Select,
  FormControl, Table, TableHead, TableRow,
  TableCell, TableBody, Pagination, Dialog,
  DialogTitle, DialogContent, DialogActions, Alert
} from '@mui/material';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const STATUS_OPTIONS = ['All', 'New', 'Contacted', 'Qualified', 'Lost'];
const EMPTY_FORM = { name: '', email: '', phone: '', status: 'New', assignedTo: '', company: '' };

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
  '& input': { color: '#FFD700', '&::placeholder': { color: '#555', opacity: 1 } },
};

export default function Leads() {
  const { token } = useAuth();
  const headers = { Authorization: `Bearer ${token}` };

  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [users, setUsers] = useState([]);
  const [companies, setCompanies] = useState([]);

  const fetchLeads = async () => {
    try {
      const params = { page, limit: 10, search };
      if (status !== 'All') params.status = status;
      const { data } = await axios.get('https://mini-crm-backend-pr25.onrender.com/api/leads', { headers, params });
      setLeads(data.leads);
      setTotalPages(data.totalPages);
    } catch (err) { console.error(err); }
  };

  const fetchDropdowns = async () => {
    try {
      const [u, c] = await Promise.all([
        axios.get('https://mini-crm-backend-pr25.onrender.com/api/users', { headers }),
        axios.get('https://mini-crm-backend-pr25.onrender.com/api/companies', { headers }),
      ]);
      setUsers(u.data);
      setCompanies(c.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchLeads(); }, [page, search, status]);
  useEffect(() => { fetchDropdowns(); }, []);

  const handleAdd = () => { setEditId(null); setForm(EMPTY_FORM); setFormError(''); setOpen(true); };

  const handleEdit = (lead) => {
    setEditId(lead._id);
    setForm({
      name: lead.name, email: lead.email, phone: lead.phone,
      status: lead.status,
      assignedTo: lead.assignedTo?._id || '',
      company: lead.company?._id || '',
    });
    setFormError(''); setOpen(true);
  };

  const handleSave = async () => {
    if (!form.name || !form.email) { setFormError('Name and Email are required'); return; }
    try {
      const sendData = { ...form, company: form.company || null, assignedTo: form.assignedTo || null };
      if (editId) {
        await axios.put(`https://mini-crm-backend-pr25.onrender.com/api/leads/${editId}`, sendData, { headers });
      } else {
        await axios.post('https://mini-crm-backend-pr25.onrender.com/api/leads', sendData, { headers });
      }
      setOpen(false); fetchLeads();
    } catch (err) { setFormError(err.response?.data?.message || 'Error saving lead'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this lead?')) return;
    await axios.delete(`https://mini-crm-backend-pr25.onrender.com/api/leads/${id}`, { headers });
    fetchLeads();
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" mb={1} sx={{
        background: 'linear-gradient(90deg, #FFD700, #B8860B)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
      }}>
        Leads
      </Typography>
      <Typography variant="body2" sx={{ color: '#666', mb: 3 }}>
        Manage your leads
      </Typography>

      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap', alignItems: 'center' }}>
        <TextField
          placeholder="Search..." size="small" value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          sx={{ ...darkInput, width: 220 }}
        />
        <FormControl size="small" sx={{ ...darkInput, minWidth: 150 }}>
          <Select value={status}
            onChange={(e) => { setStatus(e.target.value); setPage(1); }}
            sx={{ color: '#FFD700' }}
            MenuProps={{ PaperProps: { sx: { bgcolor: '#1a1a1a', border: '1px solid #B8860B' } } }}>
            {STATUS_OPTIONS.map(s => (
              <MenuItem key={s} value={s} sx={{ color: '#FFD700', '&:hover': { bgcolor: '#B8860B22' } }}>{s}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button onClick={handleAdd} sx={{
          background: 'linear-gradient(90deg, #B8860B, #FFD700)',
          color: '#000', fontWeight: 'bold', borderRadius: 2, px: 3,
          '&:hover': { background: 'linear-gradient(90deg, #FFD700, #B8860B)' },
        }}>
          + ADD LEAD
        </Button>
      </Box>

      <Box sx={{ border: '1px solid #B8860B33', borderRadius: 2, overflow: 'hidden' }}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: '#1a1a1a' }}>
              {['Name', 'Email', 'Phone', 'Status', 'Assigned To', 'Actions'].map(h => (
                <TableCell key={h} sx={{ color: '#FFD700', fontWeight: 'bold', borderColor: '#B8860B33' }}>
                  {h}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {leads.map((lead, i) => (
              <TableRow key={lead._id} sx={{
                bgcolor: i % 2 === 0 ? '#0f0f0f' : '#111',
                '&:hover': { bgcolor: '#1a1a00' },
              }}>
                <TableCell sx={{ color: '#fff', borderColor: '#B8860B22' }}>{lead.name}</TableCell>
                <TableCell sx={{ color: '#ccc', borderColor: '#B8860B22' }}>{lead.email}</TableCell>
                <TableCell sx={{ color: '#ccc', borderColor: '#B8860B22' }}>{lead.phone}</TableCell>
                <TableCell sx={{ borderColor: '#B8860B22' }}>
                  <Box sx={{
                    display: 'inline-block', px: 1.5, py: 0.3, borderRadius: 10,
                    bgcolor: lead.status === 'Qualified' ? '#0a2a0a' :
                             lead.status === 'Lost' ? '#2a0a0a' :
                             lead.status === 'Contacted' ? '#1a1a00' : '#0a0a2a',
                    color: lead.status === 'Qualified' ? '#4caf50' :
                           lead.status === 'Lost' ? '#f44336' :
                           lead.status === 'Contacted' ? '#FFD700' : '#90caf9',
                    fontSize: 12, fontWeight: 'bold',
                  }}>
                    {lead.status}
                  </Box>
                </TableCell>
                <TableCell sx={{ color: '#ccc', borderColor: '#B8860B22' }}>
                  {lead.assignedTo?.name || '—'}
                </TableCell>
                <TableCell sx={{ borderColor: '#B8860B22' }}>
                  <Button size="small" onClick={() => handleEdit(lead)}
                    sx={{ color: '#FFD700', mr: 1, '&:hover': { bgcolor: '#FFD70022' } }}>
                    Edit
                  </Button>
                  <Button size="small" onClick={() => handleDelete(lead._id)}
                    sx={{ color: '#f44336', '&:hover': { bgcolor: '#f4433622' } }}>
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {leads.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ color: '#555', py: 4 }}>
                  No leads found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
        <Pagination count={totalPages} page={page}
          onChange={(_, v) => setPage(v)} color="primary"
          sx={{ '& .MuiPaginationItem-root': { color: '#FFD700', borderColor: '#B8860B' } }} />
      </Box>

      {/* Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm"
  PaperProps={{ sx: {
    bgcolor: '#0f0f0f',
    backgroundImage: 'none',
    border: '1px solid #B8860B',
    borderRadius: 3,
    boxShadow: '0 0 40px rgba(184,134,11,0.2)',
    '& .MuiDialogTitle-root': { bgcolor: '#0f0f0f' },
    '& .MuiDialogContent-root': { bgcolor: '#0f0f0f' },
    '& .MuiDialogActions-root': { bgcolor: '#0f0f0f' },
    '& .MuiDivider-root': { display: 'none' },
  }}}>

        <Box sx={{ height: 3, background: 'linear-gradient(90deg, #B8860B, #FFD700, #B8860B)' }} />

        <DialogTitle sx={{
          color: '#FFD700', fontWeight: 'bold', fontSize: 18,
          borderBottom: '1px solid #B8860B33', pb: 2,
          bgcolor: '#0f0f0f',
          display: 'flex', alignItems: 'center', gap: 1,
        }}>
          {editId ? '✏️ Edit Lead' : '➕ Add Lead'}
        </DialogTitle>

        <DialogContent sx={{
          display: 'flex', flexDirection: 'column', gap: 2.5,
          mt: 2, px: 3, bgcolor: '#0f0f0f',
        }}>
          {formError && (
            <Alert severity="error" sx={{ bgcolor: '#1a0000', color: '#ff6b6b', border: '1px solid #ff000033' }}>
              {formError}
            </Alert>
          )}

          {/* Name */}
          <Box>
            <Typography sx={{ color: '#FFD700', fontSize: 11, letterSpacing: 1.5, mb: 0.8, fontWeight: 'bold' }}>
              NAME
            </Typography>
            <TextField fullWidth placeholder="Enter name"
              value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              sx={darkInput} />
          </Box>

          {/* Email */}
          <Box>
            <Typography sx={{ color: '#FFD700', fontSize: 11, letterSpacing: 1.5, mb: 0.8, fontWeight: 'bold' }}>
              EMAIL
            </Typography>
            <TextField fullWidth placeholder="Enter email"
              value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              sx={darkInput} />
          </Box>

          {/* Phone */}
          <Box>
            <Typography sx={{ color: '#FFD700', fontSize: 11, letterSpacing: 1.5, mb: 0.8, fontWeight: 'bold' }}>
              PHONE
            </Typography>
            <TextField fullWidth placeholder="Enter phone (numbers only)"
              value={form.phone}
              onChange={(e) => {
                const val = e.target.value.replace(/[^0-9]/g, '');
                setForm({ ...form, phone: val });
              }}
              inputProps={{ maxLength: 10, inputMode: 'numeric' }}
              sx={darkInput} />
          </Box>

          {/* Status */}
          <Box>
            <Typography sx={{ color: '#FFD700', fontSize: 11, letterSpacing: 1.5, mb: 0.8, fontWeight: 'bold' }}>
              STATUS
            </Typography>
            <FormControl fullWidth sx={darkInput}>
              <Select value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                sx={{ color: '#FFD700', bgcolor: '#1a1a1a' }}
                MenuProps={{ PaperProps: { sx: { bgcolor: '#1a1a1a', border: '1px solid #B8860B' } } }}>
                {['New', 'Contacted', 'Qualified', 'Lost'].map(s => (
                  <MenuItem key={s} value={s} sx={{ color: '#FFD700', '&:hover': { bgcolor: '#B8860B22' } }}>{s}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          {/* Assigned To */}
          <Box>
            <Typography sx={{ color: '#FFD700', fontSize: 11, letterSpacing: 1.5, mb: 0.8, fontWeight: 'bold' }}>
              ASSIGNED TO
            </Typography>
            <FormControl fullWidth sx={darkInput}>
              <Select value={form.assignedTo}
                onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
                sx={{ color: '#FFD700', bgcolor: '#1a1a1a' }}
                displayEmpty
                MenuProps={{ PaperProps: { sx: { bgcolor: '#1a1a1a', border: '1px solid #B8860B' } } }}>
                <MenuItem value="" sx={{ color: '#555' }}>None</MenuItem>
                {users.map(u => (
                  <MenuItem key={u._id} value={u._id} sx={{ color: '#FFD700', '&:hover': { bgcolor: '#B8860B22' } }}>{u.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          {/* Company */}
          <Box>
            <Typography sx={{ color: '#FFD700', fontSize: 11, letterSpacing: 1.5, mb: 0.8, fontWeight: 'bold' }}>
              COMPANY
            </Typography>
            <FormControl fullWidth sx={darkInput}>
              <Select value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                sx={{ color: '#FFD700', bgcolor: '#1a1a1a' }}
                displayEmpty
                MenuProps={{ PaperProps: { sx: { bgcolor: '#1a1a1a', border: '1px solid #B8860B' } } }}>
                <MenuItem value="" sx={{ color: '#555' }}>None</MenuItem>
                {companies.map(c => (
                  <MenuItem key={c._id} value={c._id} sx={{ color: '#FFD700', '&:hover': { bgcolor: '#B8860B22' } }}>{c.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </DialogContent>

        <DialogActions sx={{
          borderTop: '1px solid #B8860B33', p: 2.5, gap: 1,
          bgcolor: '#0f0f0f',
        }}>
          <Button onClick={() => setOpen(false)} sx={{
            background: 'linear-gradient(90deg, #2a2a2a, #333)',
            color: '#fff', fontWeight: 'bold', borderRadius: 2, px: 4,
            border: '1px solid #555',
            '&:hover': { border: '1px solid #B8860B', color: '#FFD700' },
          }}>
            CANCEL
          </Button>
          <Button onClick={handleSave} sx={{
            background: 'linear-gradient(90deg, #B8860B, #FFD700)',
            color: '#000', fontWeight: 'bold', borderRadius: 2, px: 4,
            '&:hover': { background: 'linear-gradient(90deg, #FFD700, #B8860B)',
                         boxShadow: '0 0 15px rgba(255,215,0,0.4)' },
          }}>
            SAVE
          </Button>
        </DialogActions>

        <Box sx={{ height: 2, background: 'linear-gradient(90deg, transparent, #B8860B, transparent)' }} />
      </Dialog>
    </Box>
  );
}