import React from "react";
import {
  Box,
  Container,
  Typography,
  IconButton,
  Stack,
  Divider,
} from "@mui/material";
import { GitHub, LinkedIn } from "@mui/icons-material";
import { FaReact } from "react-icons/fa";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        mt:1,
        py: 4,
        background:
          "#49AB81", // dark blue footer
        color: "white",
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          alignItems="center"
          justifyContent="space-between"
          spacing={2}
        >
          {/* LEFT TEXT */}
          <Typography variant="body1" textAlign="center">
            © {new Date().getFullYear()} Job Portal. All rights reserved By Baghel Vikash.
          </Typography>

          {/* SOCIAL ICONS */}
          <Stack direction="row" spacing={2}>
            <IconButton
              component="a"
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                color: "white",
                "&:hover": {
                  color: "#0a66c2",
                  transform: "scale(1.1)",
                },
                transition: "0.3s",
              }}
            >
              <LinkedIn fontSize="large" />
            </IconButton>

            <IconButton
              component="a"
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                color: "white",
                "&:hover": {
                  color: "#000",
                  backgroundColor: "white",
                  transform: "scale(1.1)",
                },
                transition: "0.3s",
              }}
            >
              <GitHub fontSize="large" />
            </IconButton>
          </Stack>
        </Stack>

        <Divider sx={{ my: 3, borderColor: "rgba(255,255,255,0.2)" }} />

        {/* BOTTOM LINE */}
        <Typography
          variant="body2"
          align="center"
          sx={{ opacity: 0.8 }}
        >
          Built with  using React, MUI, Redux Toolkit & Saga
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
