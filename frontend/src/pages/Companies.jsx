import { useEffect, useState } from 'react';
import {
  Box, Typography, Button, TextField, Table, TableHead,
  TableRow, TableCell, TableBody, Dialog, DialogTitle,
  DialogContent, DialogActions, Alert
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
  '& input': { color: '#FFD700' },
};

const EMPTY_FORM = { name: '', industry: '', location: '' };

export default function Companies() {
  const { token } = useAuth();
  const headers = { Authorization: `Bearer ${token}` };

  const [companies, setCompanies] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [selected, setSelected] = useState(null);
  const [leads, setLeads] = useState([]);
  const [detailOpen, setDetailOpen] = useState(false);

  const fetchCompanies = async () => {
    try {
      const { data } = await axios.get('https://mini-crm-backend-pr25.onrender.com/api/companies', { headers });
      setCompanies(data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchCompanies(); }, []);

  const handleAdd = () => { setForm(EMPTY_FORM); setFormError(''); setOpen(true); };

  const handleSave = async () => {
    if (!form.name) { setFormError('Company name is required'); return; }
    try {
      await axios.post('https://mini-crm-backend-pr25.onrender.com/api/companies', form, { headers });
      setOpen(false);
      fetchCompanies();
    } catch (err) { setFormError(err.response?.data?.message || 'Error saving'); }
  };

  const handleView = async (company) => {
    setSelected(company);
    try {
      const { data } = await axios.get(`https://mini-crm-backend-pr25.onrender.com/api/companies/${company._id}`, { headers });
      setLeads(data.leads || []);
    } catch (err) { setLeads([]); }
    setDetailOpen(true);
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" mb={1} sx={{
        background: 'linear-gradient(90deg, #FFD700, #B8860B)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
      }}>
        Companies
      </Typography>
      <Typography variant="body2" sx={{ color: '#666', mb: 3 }}>
        Manage your companies
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Button onClick={handleAdd} sx={{
          background: 'linear-gradient(90deg, #B8860B, #FFD700)',
          color: '#000', fontWeight: 'bold', borderRadius: 2, px: 3,
          '&:hover': { background: 'linear-gradient(90deg, #FFD700, #B8860B)' },
        }}>
          + ADD COMPANY
        </Button>
      </Box>

      <Box sx={{ border: '1px solid #B8860B33', borderRadius: 2, overflow: 'hidden' }}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: '#1a1a1a' }}>
              {['Company Name', 'Industry', 'Location', 'Actions'].map(h => (
                <TableCell key={h} sx={{ color: '#FFD700', fontWeight: 'bold', borderColor: '#B8860B33' }}>
                  {h}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {companies.map((c, i) => (
              <TableRow key={c._id} sx={{
                bgcolor: i % 2 === 0 ? '#0f0f0f' : '#111',
                '&:hover': { bgcolor: '#1a1a00' },
              }}>
                <TableCell sx={{ color: '#fff', borderColor: '#B8860B22' }}>{c.name}</TableCell>
                <TableCell sx={{ color: '#ccc', borderColor: '#B8860B22' }}>{c.industry || '—'}</TableCell>
                <TableCell sx={{ color: '#ccc', borderColor: '#B8860B22' }}>{c.location || '—'}</TableCell>
                <TableCell sx={{ borderColor: '#B8860B22' }}>
                  <Button size="small" onClick={() => handleView(c)}
                    sx={{ color: '#FFD700', '&:hover': { bgcolor: '#FFD70022' } }}>
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {companies.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ color: '#555', py: 4 }}>
                  No companies found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Box>

      {/* Add Company Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <Box sx={{ height: 3, background: 'linear-gradient(90deg, #B8860B, #FFD700, #B8860B)' }} />
        <DialogTitle sx={{ color: '#FFD700', fontWeight: 'bold', fontSize: 18, borderBottom: '1px solid #B8860B33' }}>
          🏢 Add Company
        </DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, mt: 2 }}>
          {formError && <Alert severity="error" sx={{ bgcolor: '#1a0000', color: '#ff6b6b' }}>{formError}</Alert>}

          <Box>
            <Typography sx={{ color: '#FFD700', fontSize: 11, letterSpacing: 1.5, mb: 0.8, fontWeight: 'bold' }}>COMPANY NAME</Typography>
            <TextField fullWidth placeholder="Enter company name"
              value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              sx={darkInput} />
          </Box>

          <Box>
            <Typography sx={{ color: '#FFD700', fontSize: 11, letterSpacing: 1.5, mb: 0.8, fontWeight: 'bold' }}>INDUSTRY</Typography>
            <TextField fullWidth placeholder="e.g. IT, Finance, Healthcare"
              value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })}
              sx={darkInput} />
          </Box>

          <Box>
            <Typography sx={{ color: '#FFD700', fontSize: 11, letterSpacing: 1.5, mb: 0.8, fontWeight: 'bold' }}>LOCATION</Typography>
            <TextField fullWidth placeholder="e.g. Chennai, Mumbai"
              value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}
              sx={darkInput} />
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

      {/* Company Detail Dialog */}
      <Dialog open={detailOpen} onClose={() => setDetailOpen(false)} fullWidth maxWidth="md">
        <Box sx={{ height: 3, background: 'linear-gradient(90deg, #B8860B, #FFD700, #B8860B)' }} />
        <DialogTitle sx={{ color: '#FFD700', fontWeight: 'bold', fontSize: 18, borderBottom: '1px solid #B8860B33' }}>
          🏢 {selected?.name}
        </DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          {/* Company Info */}
          <Box sx={{ display: 'flex', gap: 4, mb: 3 }}>
            <Box>
              <Typography sx={{ color: '#777', fontSize: 11, letterSpacing: 1 }}>INDUSTRY</Typography>
              <Typography sx={{ color: '#FFD700', fontWeight: 'bold' }}>{selected?.industry || '—'}</Typography>
            </Box>
            <Box>
              <Typography sx={{ color: '#777', fontSize: 11, letterSpacing: 1 }}>LOCATION</Typography>
              <Typography sx={{ color: '#FFD700', fontWeight: 'bold' }}>{selected?.location || '—'}</Typography>
            </Box>
          </Box>

          {/* Associated Leads */}
          <Typography sx={{ color: '#FFD700', fontWeight: 'bold', mb: 1.5 }}>
            Associated Leads ({leads.length})
          </Typography>
          <Box sx={{ border: '1px solid #B8860B33', borderRadius: 2, overflow: 'hidden' }}>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: '#1a1a1a' }}>
                  {['Name', 'Email', 'Status'].map(h => (
                    <TableCell key={h} sx={{ color: '#FFD700', fontWeight: 'bold', borderColor: '#B8860B33' }}>{h}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {leads.map((lead, i) => (
                  <TableRow key={lead._id} sx={{ bgcolor: i % 2 === 0 ? '#0f0f0f' : '#111' }}>
                    <TableCell sx={{ color: '#fff', borderColor: '#B8860B22' }}>{lead.name}</TableCell>
                    <TableCell sx={{ color: '#ccc', borderColor: '#B8860B22' }}>{lead.email}</TableCell>
                    <TableCell sx={{ borderColor: '#B8860B22' }}>
                      <Box sx={{
                        display: 'inline-block', px: 1.5, py: 0.3, borderRadius: 10,
                        bgcolor: lead.status === 'Qualified' ? '#0a2a0a' :
                                 lead.status === 'Lost' ? '#2a0a0a' : '#1a1a00',
                        color: lead.status === 'Qualified' ? '#4caf50' :
                               lead.status === 'Lost' ? '#f44336' : '#FFD700',
                        fontSize: 12, fontWeight: 'bold',
                      }}>{lead.status}</Box>
                    </TableCell>
                  </TableRow>
                ))}
                {leads.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={3} align="center" sx={{ color: '#555', py: 3 }}>
                      No leads found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Box>
        </DialogContent>
        <DialogActions sx={{ borderTop: '1px solid #B8860B33', p: 2 }}>
          <Button onClick={() => setDetailOpen(false)} sx={{
            background: 'linear-gradient(90deg, #B8860B, #FFD700)',
            color: '#000', fontWeight: 'bold', borderRadius: 2, px: 4,
          }}>CLOSE</Button>
        </DialogActions>
        <Box sx={{ height: 2, background: 'linear-gradient(90deg, transparent, #B8860B, transparent)' }} />
      </Dialog>
    </Box>
  );
}