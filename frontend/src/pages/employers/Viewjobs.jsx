import React, { useEffect, useState,useCallback } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  CardActions,
  IconButton,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  CircularProgress,
  MenuItem,
  Box,
} from "@mui/material";
import { Edit, Delete, Close } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import {
  getMyJobsRequest,
  updateJobRequest,
  deleteJobRequest,
} from "../../features/Viewjobs/myjobSlice";


const categories = [
  "Graphics & Design",
  "Mobile App Development",
  "Frontend Web Development",
  "Business Development Executive",
  "Account & Finance",
  "Artificial Intelligence",
  "Video Animation",
  "MEAN Stack Development",
  "MERN Stack Development",
  "Data Entry Operator",
];

const Viewjobs = () => {
  const dispatch = useDispatch();
  const { myjob = [], loading } = useSelector((state) => state.myjob || {});

  const [open, setOpen] = useState(false);
  const [currentJob, setCurrentJob] = useState(null);

  useEffect(() => {
    dispatch(getMyJobsRequest());
  }, [dispatch]);

  const handleEdit = (job) => {
    setCurrentJob(job);
    setOpen(true);
  };

  const handleUpdate = () => {
    dispatch(
      updateJobRequest({
        id: currentJob._id,
        data: { ...currentJob },
      })
    );
    setOpen(false);
  };

  const handleClose = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  if (loading)
    return (
      <CircularProgress
        sx={{ display: "block", mx: "auto", mt: 4 }}
        color="primary"
      />
    );

  if (!myjob || myjob.length === 0)
    return (
      <Typography
        align="center"
        mt={8}
        variant="h6"
        color="text.secondary"
        justifyContent={"center"}
      >
        You've not posted any job or may be you deleted all of your jobs!
      </Typography>
    );

  return (
    <>
      <Grid container spacing={3} sx={{ p: 3 }} justifyContent={"center"}>
        {myjob.map((job) => (
          <Grid item xs={12} md={6} key={job._id}>
            <Card container sx={{ width:"450px", borderRadius: 3, boxShadow: 4, transition: "0.3s", "&:hover": { transform: "translateY(-4px)" } }}>
              <CardContent>
                <Typography variant="h6" fontWeight={600}>
                  {job.title}
                </Typography>
                <Typography color="text.secondary">{job.category}</Typography>
                <Typography variant="body2">{job.country}, {job.city}</Typography>
                <Typography variant="body2">{job.location}</Typography>
                <Typography variant="body2" fontWeight={500}>
                  Salary:{" "}
                  {job.fixedSalary
                    ? `${job.fixedSalary} (Fixed)`
                    : `${job.salaryFrom} - ${job.salaryTo} (Negotiable)`}
                </Typography>
                <Typography variant="body2" mt={1}>{job.description}</Typography>
              </CardContent>

              <CardActions sx={{ justifyContent: "flex-end" }}>
                <IconButton color="primary" onClick={() => handleEdit(job)}>
                  <Edit />
                </IconButton>
                <IconButton color="error" onClick={() => dispatch(deleteJobRequest(job._id))}>
                  <Delete />
                </IconButton>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* EDIT MODAL */}
      <Dialog open={open} onClose={(e,reason) => {
        if (reason === "backdropClick" || reason === "escapeKeyDown") return; handleClose();  

      }} fullWidth maxWidth="sm">
        <DialogTitle sx={{ position: 'relative' }}>
           Edit Job
           <IconButton onClick={handleClose} sx={{ position: 'absolute', right: 8, top: 8 }}>
             <Close/>
           </IconButton>
        </DialogTitle>
        <DialogContent>
          <Box display="flex" flexDirection="column" gap={2} mt={1}>
            <TextField
              fullWidth
              label="Job Title"
              value={currentJob?.title || ""}
              onChange={(e) => setCurrentJob({ ...currentJob, title: e.target.value })}
            />
            <TextField
              select
              fullWidth
              label="Category"
              value={currentJob?.category || ""}
              onChange={(e) => setCurrentJob({ ...currentJob, category: e.target.value })}
            >
              {categories.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              fullWidth
              label="Country"
              value={currentJob?.country || ""}
              onChange={(e) => setCurrentJob({ ...currentJob, country: e.target.value })}
            />
            <TextField
              fullWidth
              label="City"
              value={currentJob?.city || ""}
              onChange={(e) => setCurrentJob({ ...currentJob, city: e.target.value })}
            />
            <TextField
              fullWidth
              label="Office Location"
              value={currentJob?.location || ""}
              onChange={(e) => setCurrentJob({ ...currentJob, location: e.target.value })}
            />
            <TextField
              select
              fullWidth
              label="Salary Type"
              value={currentJob?.fixedSalary ? "Fixed" : "Ranged"}
              onChange={(e) => setCurrentJob({ ...currentJob, fixedSalary: e.target.value === "Fixed" ? currentJob.fixedSalary : "", salaryFrom: e.target.value === "Ranged" ? currentJob.salaryFrom : "", salaryTo: e.target.value === "Ranged" ? currentJob.salaryTo : "" })}
            >
              <MenuItem value="Fixed">Fixed</MenuItem>
              <MenuItem value="Ranged">Ranged</MenuItem>
            </TextField>
            <Box display="flex" gap={2}>
              <TextField
                fullWidth
                label={currentJob?.fixedSalary ? "Salary" : "Min Salary"}
                type="number"
                value={currentJob?.fixedSalary || currentJob?.salaryFrom || ""}
                onChange={(e) => currentJob?.fixedSalary
                  ? setCurrentJob({ ...currentJob, fixedSalary: e.target.value })
                  : setCurrentJob({ ...currentJob, salaryFrom: e.target.value })}
              />
              {!currentJob?.fixedSalary && (
                <TextField
                  fullWidth
                  label="Max Salary"
                  type="number"
                  value={currentJob?.salaryTo || ""}
                  onChange={(e) => setCurrentJob({ ...currentJob, salaryTo: e.target.value })}
                />
              )}
            </Box>
            <TextField
              fullWidth
              label="Job Description"
              multiline
              rows={4}
              value={currentJob?.description || ""}
              onChange={(e) => setCurrentJob({ ...currentJob, description: e.target.value })}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleUpdate}>
            Update
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Viewjobs;
