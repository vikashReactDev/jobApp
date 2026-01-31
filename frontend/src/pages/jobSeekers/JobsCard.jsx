import React, { memo, useCallback,useMemo } from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Stack,
  Box,
} from "@mui/material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { selectedJob } from "../../features/jobs/jobSlice";

const CARD_HEIGHT = 180; // 🔥 fixed like shopping apps

const JobsCard = ({ job }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleDetails = useCallback(()=>
  {
    dispatch(selectedJob(job));
    navigate(`/job-details/${job._id}`);
  }
  ,[dispatch, navigate, job]);
  
  const hoverAnimation = useMemo(
    () => ({
      whileHover: { y: -6 },
      transition: { duration: 0.25 },
    }),
    []
  );

  return (
    <motion.div
    {...hoverAnimation}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      style={{ width: "100%" }}
    >
      <Card
        sx={{
          width: "100%",
          height: CARD_HEIGHT,
          display: "flex",
          flexDirection: "column",
          borderRadius: 2,
        }}
      >
        {/* CONTENT */}
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography
            variant="subtitle1"
            fontWeight={700}
            sx={{
              display:"flex",
              WebkitLineClamp: 2, // 🔥 title max 2 lines
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {job.title}
          </Typography>

          <Stack direction="column" spacing={1} mt={1}>
            <Chip label={job.category} size="small" />
            <Chip label={job.country} size="small" />
          </Stack>
        </CardContent>

        {/* BUTTON FIXED */}
        <Box p={1.5}>
          <Button
            fullWidth
            variant="contained"
            size="small"
            onClick={handleDetails}
          >
            View Details
          </Button>
        </Box>
      </Card>
    </motion.div>
  );
};

export default memo(JobsCard);
