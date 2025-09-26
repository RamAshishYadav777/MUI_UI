import React from "react";
import { Typography, Button } from "@mui/material";

const Home = () => {
  return (
    <div>
      <Typography variant="h1" component="h2" color="primary" gutterBottom>
        h1. Heading
      </Typography>
      <Button variant="contained" color="secondary">
        Contained
      </Button>
    </div>
  );
};

export default Home;
