import React from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Divider,
  Stack,
} from "@mui/material";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";

/* 🔤 Avatar helper */
const getAvatarText = (user) => {
  if (user?.name) return user.name.slice(0, 2).toUpperCase();
  if (user?.email) return user.email[0].toUpperCase();
  return "U";
};

const Profile = () => {
  const { user } = useSelector((state) => state.auth);

  if (!user) return null;

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      sx={{
        minHeight: "90vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
        bgcolor: "#f4f6f8",
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 420,
          borderRadius: 4,
          boxShadow: 6,
        }}
      >
        <CardContent>
          {/* 🔵 Avatar */}
          <Stack alignItems="center" spacing={1.5}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                fontSize: 28,
                bgcolor: "primary.main",
                fontWeight: 700,
              }}
            >
              {getAvatarText(user)}
            </Avatar>

            <Typography variant="h6" fontWeight={600}>
              {user.name || "No Name"}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {user.role}
            </Typography>
          </Stack>

          <Divider sx={{ my: 3 }} />

          {/* 📄 User Details */}
          <Stack spacing={2}>
            <Box>
              <Typography variant="caption" color="text.secondary">
                Full Name
              </Typography>
              <Typography fontWeight={500}>
                {user.name || "-"}
              </Typography>
            </Box>

            <Box>
              <Typography variant="caption" color="text.secondary">
                Email
              </Typography>
              <Typography fontWeight={500}>
                {user.email || "-"}
              </Typography>
            </Box>

            <Box>
              <Typography variant="caption" color="text.secondary">
                Phone Number
              </Typography>
              <Typography fontWeight={500}>
                {user.phone || "Not Provided"}
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Profile;
