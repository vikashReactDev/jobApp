import React from "react";
import { Container, Grid, Card, Typography, Box } from "@mui/material";
import { motion } from "framer-motion";
import { FaReact } from "react-icons/fa";
import {
  MdOutlineDesignServices,
  MdOutlineWebhook,
  MdOutlineAnimation,
  MdAccountBalance,
} from "react-icons/md";
import { TbAppsFilled } from "react-icons/tb";
import { GiArtificialIntelligence } from "react-icons/gi";
import { IoGameController } from "react-icons/io5";

const categories = [
  {
    title: "Graphic Design",
    jobs: "305 Positions",
    icon: <MdOutlineDesignServices />,
  },
  {
    title: "Mobile Development",
    jobs: "305 Positions",
    icon: <TbAppsFilled />,
  },
  {
    title: "Frontend Development",
    jobs: "305 Positions",
    icon: <MdOutlineWebhook />,
  },
  {
    title: "Artificial Intelligence",
    jobs: "305 Positions",
    icon: <GiArtificialIntelligence />,
  },
  {
    title: "Game Development",
    jobs: "305 Positions",
    icon: <IoGameController />,
  },
  {
    title: "Account & Finance",
    jobs: "305 Positions",
    icon: <MdAccountBalance />,
  },
  {
    title: "Video Animation",
    jobs: "305 Positions",
    icon: <MdOutlineAnimation />,
  },
  { title: "Mern Stack Development", jobs: "305 Positions", icon: <FaReact /> },
];

const PopularCategories = () => {
  return (
    <Container maxWidth={false} disableGutters sx={{ py: 10 }}>
      <Typography variant="h4" mb={6} fontWeight={700} textAlign="center">
        Popular Categories
      </Typography>

      <Grid container spacing={3} m={4} justifyContent={"center"}>
        {categories.map((c, i) => (
          <Grid  xs={6} md={3} key={i} display={"flex"} justifyContent={"center"}>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Card
                sx={{
                  width:"320px",
                  display: "flex",
                  p: 3,
                  backgroundColor:"#f7f9fc",
                  borderRadius: 3,
                }}
              >
                <Box
                  fontSize={30}
                  color="primary.main"
                  sx={{
                    pr:2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {c.icon}
                </Box>
                <Box flexDirection={"column"}>
                  <Typography fontWeight={600}>{c.title}</Typography>
                  <Typography variant="body2">{c.jobs}</Typography>
                </Box>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default PopularCategories;
