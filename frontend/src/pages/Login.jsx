import { useState } from 'react';
import { Box, TextField, Button, Typography, Alert } from '@mui/material';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!form.email || !form.password) { setError('All fields required'); return; }
    try {
      setLoading(true); setError('');
      const { data } = await axios.post('https://mini-crm-backend-pr25.onrender.com/api/auth/login', form);
      login(data.token, data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  const inputStyle = {
    '& .MuiOutlinedInput-root': {
      borderRadius: 2,
      bgcolor: '#111',
      color: '#fff',
      fontSize: 15,
      '& fieldset': { borderColor: '#B8860B', borderWidth: 1.5 },
      '&:hover fieldset': { borderColor: '#FFD700' },
      '&.Mui-focused fieldset': { borderColor: '#FFD700', borderWidth: 2 },
    },
    '& .MuiInputLabel-root': { color: '#777', fontSize: 14 },
    '& .MuiInputLabel-root.Mui-focused': { color: '#FFD700' },
    '& input': { color: '#fff', fontSize: 15, padding: '14px 16px' },
  };

  return (
    <Box sx={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(ellipse at center, #1a1500 0%, #0a0a0a 70%)',
    }}>
      {/* Gold glow */}
      <Box sx={{
        position: 'fixed',
        top: '30%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 500, height: 500,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(184,134,11,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <Box sx={{
        width: 420,
        borderRadius: 4,
        overflow: 'hidden',
        border: '1px solid #B8860B',
        boxShadow: '0 0 60px rgba(184,134,11,0.25), 0 20px 40px rgba(0,0,0,0.8)',
        background: 'linear-gradient(160deg, #1c1c1c 0%, #0f0f0f 100%)',
        zIndex: 1,
      }}>
        {/* Top gold bar */}
        <Box sx={{
          height: 4,
          background: 'linear-gradient(90deg, #B8860B, #FFD700, #B8860B)',
        }} />

        <Box sx={{ p: 5 }}>
          {/* Logo */}
          <Box sx={{ textAlign: 'center', mb: 5 }}>
            <Typography sx={{
              fontSize: 28,
              fontWeight: 900,
              letterSpacing: 4,
              background: 'linear-gradient(90deg, #B8860B 0%, #FFD700 50%, #B8860B 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              ◆ MINI CRM
            </Typography>
            <Box sx={{
              mt: 0.5, mx: 'auto', width: 40, height: 2,
              background: 'linear-gradient(90deg, transparent, #FFD700, transparent)',
            }} />
            <Typography sx={{ color: '#555', fontSize: 11, letterSpacing: 3, mt: 1 }}>
              PREMIUM EDITION
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{
              mb: 3, bgcolor: '#1a0000',
              color: '#ff6b6b', border: '1px solid #ff000033',
              borderRadius: 2,
            }}>
              {error}
            </Alert>
          )}

          {/* Email */}
          <Typography sx={{ color: '#777', fontSize: 12, letterSpacing: 1, mb: 0.8 }}>
            EMAIL ADDRESS
          </Typography>
          <TextField
            fullWidth
            placeholder="admin@crm.com"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            sx={{ ...inputStyle, mb: 3 }}
          />

          {/* Password */}
          <Typography sx={{ color: '#777', fontSize: 12, letterSpacing: 1, mb: 0.8 }}>
            PASSWORD
          </Typography>
          <TextField
            fullWidth
            placeholder="••••••••"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            sx={{ ...inputStyle, mb: 4 }}
          />

          {/* Button */}
          <Button
            fullWidth
            onClick={handleSubmit}
            disabled={loading}
            sx={{
              py: 1.8,
              borderRadius: 2,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: 3,
              background: loading
                ? '#333'
                : 'linear-gradient(90deg, #B8860B 0%, #FFD700 50%, #B8860B 100%)',
              backgroundSize: '200% auto',
              color: '#000',
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s',
              '&:hover': {
                backgroundPosition: 'right center',
                boxShadow: '0 0 20px rgba(255,215,0,0.4)',
                transform: 'translateY(-1px)',
              },
              '&:disabled': { color: '#555' },
            }}
          >
            {loading ? 'SIGNING IN...' : 'SIGN IN'}
          </Button>
        </Box>

        {/* Bottom gold bar */}
        <Box sx={{
          height: 3,
          background: 'linear-gradient(90deg, transparent, #B8860B, transparent)',
        }} />
      </Box>
    </Box>
  );
}