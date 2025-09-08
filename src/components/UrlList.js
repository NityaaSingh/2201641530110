import React, { useEffect, useState } from 'react';
import { Paper, List, ListItem, ListItemText, Typography, Link } from '@mui/material';
import urlService from '../api/urlService';
import logger from '../utils/logger';

export default function UrlList() {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    setUrls(urlService.getAll());
  }, []);

  const handleClick = (code) => {
    try {
      const dest = urlService.click(code);
      logger.info('Redirected click', { code, dest });
      window.open(dest, '_blank');
    } catch (e) {
      logger.error('Click failed', { code, error: e.message });
      alert(e.message);
    }
  };

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6">Your Shortened URLs</Typography>
      <List>
        {urls.map((u) => (
          <ListItem key={u.shortcode}>
            <ListItemText
              primary={
                <Link component="button" onClick={() => handleClick(u.shortcode)}>
                  {window.location.origin}/{u.shortcode}
                </Link>
              }
              secondary={u.original}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}
