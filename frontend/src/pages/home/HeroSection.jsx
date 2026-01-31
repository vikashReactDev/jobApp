import React from "react";
import { Container, Typography, Grid, Box, Card } from "@mui/material";
import { motion } from "framer-motion";
import { FaBuilding, FaSuitcase, FaUsers, FaUserPlus } from "react-icons/fa";

const stats = [
  { title: "1,23,441", label: "Live Jobs", icon: <FaSuitcase /> },
  { title: "91,220", label: "Companies", icon: <FaBuilding /> },
  { title: "2,34,200", label: "Job Seekers", icon: <FaUsers /> },
  { title: "1,03,761", label: "Employers", icon: <FaUserPlus /> },
];

const HeroSection = () => {
  return (
    <>
    <Box
      sx={{
        loading: "lazy",
        position: "relative",
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        backgroundImage: `
          linear-gradient(
    to right,
    rgba(0, 77, 64, 0.92),
    rgba(0, 121, 107, 0.7),
    rgba(178, 223, 219, 0.25)
  ),
          url(/heroS.jpg)
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Container>
        {/* TEXT OVER IMAGE */}
        <Grid container>
          <Grid xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Typography
                variant="h3"
                fontWeight={700}
                color="white"
                sx={{
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                Find a job that suits
              </Typography>

              <Typography
                variant="h3"
                fontWeight={700}
                color="white"
                mb={3}
                sx={{
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                your skills & passion
              </Typography>

              <Typography
                color="white"
                sx={{
                  mb:"20px",
                  opacity: 0.9,
                  maxWidth: 480,
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                Discover opportunities that match your career goals and grow with
                top companies worldwide.
              </Typography>
            </motion.div>
          </Grid>
        </Grid>

        {/* STATS */}
        <Grid
          container
          spacing={8}
          mt={10}
          justifyContent="center"
        >
          {stats.map((item, i) => (
            <Grid
              item
              xs={6}
              md={3}
              key={i}
              display="flex"
              justifyContent="center"
            >
              <motion.div whileHover={{ scale: 1.05 }} style={{ width: "100%" }}>
                <Card
                
                  sx={{
                    width: "100%",
                    maxWidth: 260,
                    p: 2,
                    borderRadius: 3,
                    display: "flex",
                    alignItems: "center",
                    backdropFilter: "blur(8px)",
                    backgroundColor: "rgba(255,255,255,0.9)",
                    gap:"7px"
                  }}
                >
                  <Box fontSize={30} color="primary.main">
                    {item.icon}
                  </Box>

                  <Box>
                    <Typography fontWeight={700}>
                      {item.title}
                    </Typography>
                    <Typography variant="body2">
                      {item.label}
                    </Typography>
                  </Box>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
    </>
    
  );
};

export default HeroSection;
