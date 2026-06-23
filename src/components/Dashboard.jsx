import React from 'react';
import { AlertCircle } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, Tooltip, YAxis, XAxis } from 'recharts';
import { 
  Box, 
  Grid, 
  Paper, 
  Typography, 
  Chip, 
  ThemeProvider, 
  createTheme 
} from '@mui/material';
import StarCard from './StarCard';

export default function Dashboard({ activeData, isDarkMode }) {
  
  const theme = createTheme({
    palette: {
      mode: isDarkMode ? 'dark' : 'light',
      background: {
        default: isDarkMode ? '#111827' : '#FAFAFA',
        paper: isDarkMode ? '#1F2937' : '#ffffff',
      },
    },
    typography: { fontFamily: 'inherit' }
  });

  if (!activeData) {
    return (
      // FIX: Moved display, flex, alignItems, and justifyContent inside the sx prop!
      <Box sx={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center', p: 3 }}>
        <Typography color="text.secondary">Data for this section is coming soon!</Typography>
      </Box>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ flex: 1, overflowY: 'auto', px: 3, pb: 5, bgcolor: 'background.default', minHeight: '100%' }}>
        
        <Grid container spacing={3} sx={{ mb: 4, mt: 1 }}>
          {activeData.stats.map((stat, i) => (
            <Grid item xs={12} sm={4} key={i}>
              <StarCard {...stat} />
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={3}>
          
          <Grid item xs={12} xl={8}>
            <Paper 
              elevation={isDarkMode ? 0 : 1} 
              sx={{ p: 3, borderRadius: 3, border: isDarkMode ? '1px solid #374151' : '1px solid #e5e7eb', height: '100%' }}
            >
              {/* FIX: Moved mb inside the sx prop */}
              <Box sx={{ mb: 3 }}>
                <Typography variant="h6" fontWeight="bold" color="text.primary">
                  {activeData.chartTitle}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {activeData.chartDesc}
                </Typography>
              </Box>
              
              <Box sx={{ height: 256, width: '100%', minHeight: 250 }}> 
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={activeData.chart}>
                    <YAxis hide domain={['dataMin - 100', 'dataMax + 100']} />
                    <XAxis 
                      dataKey="term" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: isDarkMode ? '#9ca3af' : '#6b7280', fontSize: 12}} 
                      dy={10} 
                    />
                    <Tooltip 
                      contentStyle={{ 
                        borderRadius: '12px', 
                        border: isDarkMode ? '1px solid #374151' : '1px solid #e5e7eb', 
                        backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
                        color: isDarkMode ? '#f9fafb' : '#111827',
                      }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      stroke={isDarkMode ? '#60a5fa' : '#111827'} 
                      strokeWidth={3} 
                      dot={false} 
                      activeDot={{ r: 6, fill: isDarkMode ? '#60a5fa' : '#111827', stroke: isDarkMode ? '#1f2937' : '#fff', strokeWidth: 2 }} 
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} xl={4}>
            <Paper 
              elevation={isDarkMode ? 0 : 1} 
              sx={{ p: 3, borderRadius: 3, border: isDarkMode ? '1px solid #374151' : '1px solid #e5e7eb', height: '100%', display: 'flex', flexDirection: 'column' }}
            >
              <Typography variant="h6" fontWeight="bold" color="text.primary" sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <AlertCircle size={20} style={{ marginRight: 8 }} /> {activeData.listTitle}
              </Typography>
              
              {/* FIX: Moved display, flexDirection, and gap inside the sx prop */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                {activeData.alerts.map((item) => (
                  <Box key={item.id} sx={{ pb: 2.5, borderBottom: '1px solid', borderColor: isDarkMode ? '#374151' : '#f3f4f6', '&:last-child': { borderBottom: 0, pb: 0 } }}>
                    
                    {/* FIX: Moved display, justifyContent, and alignItems inside the sx prop */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                      <Typography variant="subtitle2" fontWeight="bold" color="text.primary">
                        {item.name}
                      </Typography>
                      <Chip 
                        label={item.reqAction ? 'Action Required' : 'Reviewing'} 
                        color={item.reqAction ? 'error' : 'default'}
                        size="small"
                        variant={item.reqAction ? 'filled' : 'outlined'}
                        sx={{ fontSize: '10px', height: 20, fontWeight: 'bold' }}
                      />
                    </Box>

                    <Typography variant="caption" fontWeight="bold" display="block" color={isDarkMode ? 'text.secondary' : 'text.primary'} sx={{ mb: 0.5 }}>
                      {item.course}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {item.issue}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Paper>
          </Grid>

        </Grid>
      </Box>
    </ThemeProvider>
  );
}