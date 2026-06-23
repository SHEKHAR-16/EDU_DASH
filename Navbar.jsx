import React from 'react';
import { AppBar, Toolbar, Typography, Button, Avatar, Box, IconButton, Badge } from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SchoolIcon from '@mui/icons-material/School';

export default function NavBar() {
  return (
    <AppBar 
      position="static" 
      elevation={0} 
      sx={{ 
        backgroundColor: '#ffffff', 
        borderBottom: '1px solid #e2e8f0' 
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', paddingX: { xs: 2, md: 4 } }}>
        
        {/* 1. Branding Section */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <SchoolIcon sx={{ color: '#2563eb', fontSize: 28 }} />
          <Typography 
            variant="h5" 
            component="div" 
            sx={{ 
              fontWeight: 800, 
              color: '#0f172a', 
              letterSpacing: '-0.5px' 
            }}
          >
            EduDash.
          </Typography>
        </Box>

        {/* 2. User & Actions Section */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          
          {/* Notification Center */}
          <IconButton sx={{ color: '#64748b' }}>
            <Badge badgeContent={3} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          {/* User Profile Details */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box sx={{ textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#0f172a', lineHeight: 1.2 }}>
                Shekhar Ray
              </Typography>
              <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 500 }}>
                Administrator
              </Typography>
            </Box>
            <Avatar 
              sx={{ 
                width: 40, 
                height: 40,
                bgcolor: '#2563eb',
                fontSize: '1rem',
                fontWeight: 'bold'
              }} 
            >
              S
            </Avatar>
          </Box>
     
          {/* Modernized Action Button */}
          <Button 
            variant="outlined"
            sx={{ 
              borderColor: '#e2e8f0',
              color: '#475569',
              textTransform: 'none',
              fontWeight: 600,
              borderRadius: 2,
              paddingX: 3,
              '&:hover': {
                borderColor: '#cbd5e1',
                backgroundColor: '#f8fafc', 
              }
            }}
          >
            Log Out
          </Button>
        </Box>
        
      </Toolbar>
    </AppBar>
  );
}