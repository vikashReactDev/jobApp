import React from "react";
import { Container, Grid, Typography, Card, Box } from "@mui/material";
import { motion } from "framer-motion";
import { FaUserPlus } from "react-icons/fa";
import { MdFindInPage } from "react-icons/md";
import { IoMdSend } from "react-icons/io";

const steps = [
  { icon: <FaUserPlus />, title: "Create Account" },
  { icon: <MdFindInPage />, title: "Find / Post Job" },
  { icon: <IoMdSend />, title: "Apply / Hire" },
];

const HowItWorks = () => {
  return (
    <Container maxWidth={false} disableGutters width={"100%"} sx={{ py: 8 ,backgroundColor:"#f7f9fc", width:"100%" }}>
      <Typography variant="h4" textAlign="center" mb={6} fontWeight={700}>
        How It Works
      </Typography>

      <Grid container spacing={4} justifyContent={"center"}>
        {steps.map((s, i) => (
          <Grid xs={12} md={4} key={i}>
            <motion.div whileHover={{ y: -10 }}>
              <Card sx={{ p: 4, textAlign: "center", borderRadius: 3 }}>
                <Box fontSize={40} color="primary.main" sx={{justifyItems:"center"}}>
                  {s.icon}
                </Box>
                <Typography fontWeight={600} mt={2}>
                  {s.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Simple, fast and reliable process for everyone.
                </Typography>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default HowItWorks;
