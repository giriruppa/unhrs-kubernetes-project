import React from 'react';
import { Box, Typography, Breadcrumbs, Link } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const PageHeader = ({ title, subtitle, breadcrumbs = [], action }) => (
  <Box mb={3}>
    {breadcrumbs.length > 0 && (
      <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} sx={{ mb: 1 }}>
        {breadcrumbs.map((crumb, i) => (
          <Link key={i} href={crumb.href} underline="hover" color="inherit" fontSize={13}>
            {crumb.label}
          </Link>
        ))}
      </Breadcrumbs>
    )}
    <Box display="flex" justifyContent="space-between" alignItems="center">
      <Box>
        <Typography variant="h4" fontWeight={700} color="primary.main">
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            {subtitle}
          </Typography>
        )}
      </Box>
      {action && <Box>{action}</Box>}
    </Box>
  </Box>
);

export default PageHeader;