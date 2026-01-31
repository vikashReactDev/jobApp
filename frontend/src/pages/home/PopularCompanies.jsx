import React from "react";
import { Container, Grid, Card, Typography, Button, Box, useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
import {FcGoogle} from "react-icons/fc"
import { FaApple } from "react-icons/fa";
import { SiTesla } from "react-icons/si";
import { FaAmazon } from "react-icons/fa";

const companies = [
  { name: "Google", location: "Gurugram", open: 10, icon: <FcGoogle /> ,color:"#7D7D7D"},
  { name: "Apple", location: "Gurugram", open: 20, icon: <FaApple /> ,color:"#7D7D7D"},
  { name: "Tesla", location: "Gurugram", open: 5, icon: <SiTesla />,color:"#CC0000" },
  {name:"Amazon", location:"Banglore",open:15,icon:<FaAmazon/>,color:"black"}
];

const PopularCompanies = () => {
 
  return (
    
   <Container
  maxWidth={false}
  disableGutters
  sx={{ py: 10, backgroundColor: "#f7f9fc" }}
>

      <Typography
        variant="h4"
        mb={6}
        fontWeight={700}
        textAlign="center"
      >
        Top Companies
      </Typography>

      <Grid container spacing={4} justifyContent="center">
        {companies.map((c, i) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            key={i}
            display="flex"
            justifyContent="center"
          >
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 200 }}
              style={{ width: "100%" }}
            >
              <Card
                sx={{
                  p: 4,
                  borderRadius: 4,
                  maxWidth: 280,
                  mx: "auto",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                }}
              >
                {/* ICON */}
                <Box
                  sx={{
                    fontSize: 40,
                    color:`${c.color}`,
                    mb: 2,
                  }}
                >
                  {c.icon}
                </Box>

                {/* TEXT */}
                <Typography fontWeight={600} fontSize={18}>
                  {c.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={3}>
                  {c.location}
                </Typography>

                {/* BUTTON (NEW LINE) */}
                <Button
                  variant="outlined"
                  fullWidth
                  sx={{
                    mt: "auto",
                    borderRadius: 2,
                    textTransform: "none",
                    fontWeight: 600,
                  }}
                >
                  Open Positions ({c.open})
                </Button>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Container>
    
    

  );
};

export default PopularCompanies;
