import React, { useEffect, useState } from 'react';
import {
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Collapse,
  IconButton,
} from '@mui/material';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import urlService from '../api/urlService';

function Row({ row }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <TableRow>
        <TableCell>
          <IconButton size="small" onClick={() => setOpen(!open)}>
            {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
          </IconButton>
        </TableCell>
        <TableCell>{row.shortcode}</TableCell>
        <TableCell>{row.original}</TableCell>
        <TableCell>{row.createdAt}</TableCell>
        <TableCell>{row.expiresAt}</TableCell>
        <TableCell>{row.clicks.length}</TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Typography variant="subtitle1" sx={{ mt: 1 }}>
              Click Details
            </Typography>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Timestamp</TableCell>
                  <TableCell>Referrer</TableCell>
                  <TableCell>Geo</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {row.clicks.map((c, idx) => (
                  <TableRow key={idx}>
                    <TableCell>{c.ts}</TableCell>
                    <TableCell>{c.ref}</TableCell>
                    <TableCell>{c.geo}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}

export default function AnalyticsPage() {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    setStats(urlService.getAll());
  }, []);

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>
        Analytics
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell />
            <TableCell>Shortcode</TableCell>
            <TableCell>Original URL</TableCell>
            <TableCell>Created</TableCell>
            <TableCell>Expiry</TableCell>
            <TableCell>Clicks</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {stats.map((row) => (
            <Row key={row.shortcode} row={row} />
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
