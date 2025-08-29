import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

const PagerNotFound = () => {
  return (
    <Box
      sx={{
        height: "80vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        bgcolor: "#f8f9fa",
        color: "#333",
        p: 3,
      }}
    >
      <Typography variant="h1" component="h1" sx={{ fontWeight: "bold", color: "primary.main" }}>
        404
      </Typography>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Sorry, we couldn’t find the page you’re looking for.
      </Typography>
      <Button variant="contained" color="primary" size="large">
        <Link to={'/'}>Back to Home</Link>
      </Button>
    </Box>
  );
};

export default PagerNotFound;

