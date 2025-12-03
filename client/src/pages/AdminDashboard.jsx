import React from "react";
import { Box, Paper, Typography, Stack, Button, TextField, Divider } from "@mui/material";
import FeedbackList from "../components/FeedbackList";

const AdminDashboard = () => {
  return (
    <Box
      component="main"
      sx={{
        width: "100%",
        minHeight: "calc(100vh - 64px)",
        pt: { xs: "56px", md: "64px" },
        px: { xs: 2, sm: 3, md: 4 },
        display: "flex",
        justifyContent: "center",
        background: "transparent",
      }}
    >
      <Paper
        elevation={2}
        sx={{
          width: "100%",
          maxWidth: 1200,
          borderRadius: 2,
          my: 4,
          p: { xs: 2, md: 3 },
          boxSizing: "border-box",
        }}
      >
        <Stack direction={{ xs: "column", sm: "row" }} alignItems="center" justifyContent="space-between" spacing={2} mb={2}>
          <Box>
            <Typography variant="h5" fontWeight={700}>
              Admin Dashboard
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Manage and review submitted feedback
            </Typography>
          </Box>

          <Stack direction="row" spacing={1} sx={{ width: { xs: "100%", sm: "auto" } }}>
            <TextField size="small" placeholder="Search feedback..." sx={{ minWidth: 220 }} />
            <Button variant="contained">Refresh</Button>
            <Button variant="outlined">Export CSV</Button>
          </Stack>
        </Stack>

        <Divider sx={{ mb: 2 }} />

        {/* Feedback list component (keeps its own internal layout) */}
        <FeedbackList />
      </Paper>
    </Box>
  );
};

export default AdminDashboard;
