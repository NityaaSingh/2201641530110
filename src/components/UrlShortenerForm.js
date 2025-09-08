import React, { useState } from 'react';
import { TextField, Button, Paper, Typography, Grid } from '@mui/material';
import urlService from '../api/urlService';
import logger from '../utils/logger';

export default function UrlShortenerForm() {
  const [urls, setUrls] = useState([{ url: '', validity: '', code: '' }]);

  const handleChange = (index, field, value) => {
    const copy = [...urls];
    copy[index][field] = value;
    setUrls(copy);
  };

  const addField = () => {
    if (urls.length < 5) {
      setUrls([...urls, { url: '', validity: '', code: '' }]);
    }
  };

  const submit = () => {
    urls.forEach(({ url, validity, code }) => {
      if (url.trim()) {
        try {
          urlService.shorten(url, validity, code);
          logger.info('Shortened URL', { url });
        } catch (e) {
          logger.error('Error shortening', { error: e.message });
        }
      }
    });
    setUrls([{ url: '', validity: '', code: '' }]);
  };

  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        Shorten up to 5 URLs
      </Typography>
      {urls.map((row, i) => (
        <Grid container spacing={2} key={i} sx={{ mb: 2 }}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Long URL"
              value={row.url}
              onChange={(e) => handleChange(i, 'url', e.target.value)}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <TextField
              label="Validity (minutes)"
              value={row.validity}
              onChange={(e) => handleChange(i, 'validity', e.target.value)}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <TextField
              label="Custom Code"
              value={row.code}
              onChange={(e) => handleChange(i, 'code', e.target.value)}
            />
          </Grid>
        </Grid>
      ))}
      <Button onClick={addField} disabled={urls.length >= 5}>
        Add Another
      </Button>
      <Button variant="contained" onClick={submit} sx={{ ml: 2 }}>
        Shorten
      </Button>
    </Paper>
  );
}

