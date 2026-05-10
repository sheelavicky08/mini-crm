import { useEffect, useState } from 'react';
import { Box, Typography, Card, CardContent, Grid } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import StarIcon from '@mui/icons-material/Star';
import TaskIcon from '@mui/icons-material/Task';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const statCards = (stats) => [
  { label: 'Total Leads', value: stats.totalLeads, icon: <PeopleIcon sx={{ fontSize: 40 }} />, color: '#FFD700' },
  { label: 'Qualified Leads', value: stats.qualifiedLeads, icon: <StarIcon sx={{ fontSize: 40 }} />, color: '#FFA500' },
  { label: 'Tasks Due Today', value: stats.tasksDueToday, icon: <TaskIcon sx={{ fontSize: 40 }} />, color: '#B8860B' },
  { label: 'Completed Tasks', value: stats.completedTasks, icon: <CheckCircleIcon sx={{ fontSize: 40 }} />, color: '#DAA520' },
];

export default function Dashboard() {
  const { token } = useAuth();
  const [stats, setStats] = useState({ totalLeads: 0, qualifiedLeads: 0, tasksDueToday: 0, completedTasks: 0 });

  useEffect(() => {
    axios.get('https://mini-crm-backend-pr25.onrender.com/api/dashboard',
      { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setStats(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" mb={1}
        sx={{ background: 'linear-gradient(90deg, #FFD700, #B8860B)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        Dashboard
      </Typography>
      <Typography variant="body2" sx={{ color: '#666', mb: 4 }}>
        Welcome back — here's your overview
      </Typography>

      <Grid container spacing={3}>
        {statCards(stats).map(card => (
          <Grid item xs={12} sm={6} key={card.label}>
            <Card sx={{
              background: 'linear-gradient(135deg, #1a1a1a, #111)',
              border: '1px solid #B8860B',
              borderRadius: 3,
              boxShadow: '0 4px 20px rgba(184,134,11,0.15)',
              '&:hover': { boxShadow: '0 8px 30px rgba(255,215,0,0.2)', transform: 'translateY(-2px)' },
              transition: 'all 0.3s',
            }}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 3, p: 3 }}>
                <Box sx={{ color: card.color }}>{card.icon}</Box>
                <Box>
                  <Typography variant="body2" sx={{ color: '#888' }}>{card.label}</Typography>
                  <Typography variant="h3" fontWeight="bold" sx={{ color: card.color }}>
                    {card.value}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}