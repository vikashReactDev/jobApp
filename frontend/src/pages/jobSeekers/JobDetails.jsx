import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Button,
  Stack,
  CircularProgress,
  Card,
  CardContent,
  Divider,
  Box,
  Chip,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { useParams } from "react-router-dom";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PaymentsIcon from "@mui/icons-material/Payments";
import CategoryIcon from "@mui/icons-material/Category";
import ApplyJobModal from "./ApplyJobModal";
import { selectedJobRequest } from "../../features/jobs/jobSlice";
import { FaRupeeSign } from "react-icons/fa";
import { TbCategory } from "react-icons/tb";
import { MdOutlineDescription } from "react-icons/md";

const JobDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { selectedJob, loading } = useSelector((state) => state.jobs);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!selectedJob || selectedJob._id !== id) {
      dispatch(selectedJobRequest(id));
    }
  }, [id, selectedJob, dispatch]);

  /* -------- LOADING -------- */
  if (loading) {
    return (
      <Container sx={{ mt: 10, textAlign: "center" }}>
        <CircularProgress size={40} />
        <Typography mt={2} color="text.secondary">
          Loading job details...
        </Typography>
      </Container>
    );
  }

  /* -------- EMPTY -------- */
  if (!selectedJob) {
    return (
      <Container sx={{ mt: 10, textAlign: "center" }}>
        <Typography variant="h6">No job found</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 6, mb: 8 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* ---------- HEADER ---------- */}
        <Typography variant="h4" fontWeight="bold" guutterBottom>
          {selectedJob.title}
        </Typography>

        <Stack direction="row" spacing={1} mb={3} flexWrap="wrap">
          <Chip icon={<TbCategory size={20} />} label={selectedJob.category} />
          <Chip icon={<WorkOutlineIcon />} label="Full Time" />
        </Stack>

        {/* ---------- MAIN CARD ---------- */}
        <Card elevation={3}>
          <CardContent>
            <Stack spacing={3}>
              {/* --- Location --- */}
              <Box>
                <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                <LocationOnIcon size={20} />
                  <Typography variant="h6" fontWeight="600" mb={1}>
                     Location
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography>
                    {selectedJob.city}, {selectedJob.country}-{" "}
                    {selectedJob.location}
                  </Typography>
                </Stack>
              </Box>

              <Divider />

              {/* --- Description --- */}
              <Box>
                <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                  <MdOutlineDescription size={20} />
                  <Typography variant="h6" fontWeight={600}>
                    Job Description
                  </Typography>
                </Stack>
                <Typography color="text.secondary" lineHeight={1.7}>
                  {selectedJob.description}
                </Typography>
              </Box>

              <Divider />

              {/* --- Salary --- */}
              <Box>
              <Stack direction="row" spacing={1} alignItems="center" mb={1}>
              
                  <PaymentsIcon size={20} />  
                <Typography variant="h6" fontWeight="600" mb={1}>
                  Salary
                </Typography>
                </Stack>
                {selectedJob.fixedSalary ? (
                  <Typography>
                    {selectedJob.fixedSalary} <strong>(Fixed)</strong>
                  </Typography>
                ) : (
                  <Typography>
                    {selectedJob.salaryFrom} - {selectedJob.salaryTo}{" "}
                    <strong>(Range)</strong>
                  </Typography>
                )}
              </Box>

              <Divider />

              {/* --- Posted --- */}
              <Typography variant="caption" color="text.secondary">
                Job posted on: {selectedJob.jobPostedOn}
              </Typography>
            </Stack>
          </CardContent>
        </Card>

        {/* ---------- APPLY CTA ---------- */}
        {user?.role !== "Employer" && (
          <Box
            sx={{
              position: "sticky",
              bottom: 0,
              background: "#fff",
              py: 2,
              mt: 4,
              borderTop: "1px solid #eee",
            }}
          >
            <Button
              variant="contained"
              size="large"
              fullWidth
              sx={{ borderRadius: 2, py: 1.5 }}
              onClick={() => setOpen(true)}
            >
              Apply Now
            </Button>
          </Box>
        )}

        <ApplyJobModal open={open} setOpen={setOpen} jobId={selectedJob._id} />
      </motion.div>
    </Container>
  );
};

export default JobDetails;
