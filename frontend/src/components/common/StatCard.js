import React from 'react';
import { Card, CardContent, Typography, Box, Avatar } from '@mui/material';

const StatCard = ({ title, value, icon, color = '#1976d2', subtitle }) => (
  <Card elevation={2} sx={{
    borderRadius: 3,
    border: `1px solid ${color}22`,
    '&:hover': { transform: 'translateY(-2px)', transition: '0.2s' }
  }}>
    <CardContent>
      <Box display="flex" justifyContent="space-between" alignItems="flex-start">
        <Box>
          <Typography variant="body2" color="text.secondary" fontWeight={500}>
            {title}
          </Typography>
          <Typography variant="h3" fontWeight={700} color={color} mt={1}>
            {value}
          </Typography>
          {subtitle && (
            <Typography variant="caption" color="text.secondary">
              {subtitle}
            </Typography>
          )}
        </Box>
        <Avatar sx={{ bgcolor: `${color}22`, width: 52, height: 52 }}>
          {React.cloneElement(icon, { sx: { color, fontSize: 28 } })}
        </Avatar>
      </Box>
    </CardContent>
  </Card>
);

export default StatCard;