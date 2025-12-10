import React from "react";
import { Button, Typography, Box } from "@mui/material";

const MaterialUI = () => {
  return (
    <Box
      sx={{
        border: "1px solid #1976d2",
        bgcolor: "#e3f2fd",
        p: 2,
        mb: 3,
        borderRadius: 1,
      }}
    >
      <Typography variant="h6" gutterBottom>
        Material-UI Components
      </Typography>
      <Typography variant="body2" gutterBottom>
        This is a simple card component using Material UI.
      </Typography>
      <Button variant="contained" color="primary" sx={{ mr: 1 }}>
        PRIMARY
      </Button>
      <Button variant="outlined" color="primary">
        OUTLINED BUTTON
      </Button>
    </Box>
  );
};

export default MaterialUI;