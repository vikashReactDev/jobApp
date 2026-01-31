import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  CircularProgress,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  getApplicationsRequest,
  deleteApplicationRequest,
} from "../../features/applicants/applicantsSlice";
import ResumeModal from "./ResumeModal";

const ApplicantsApplications = () => {
  const dispatch = useDispatch();
  const { applications, loading } = useSelector(
    (state) => state.applicants || { applications: [], loading: false }
  );

  const [openModal, setOpenModal] = useState(false);
  const [resumeData, setResumeData] = useState({
    url: "",
    name: "",
  }); 

  useEffect(() => {
    dispatch(getApplicationsRequest());
  }, [dispatch]);

  const openResume = (resumeUrl, name) => {
    setResumeData({ url: resumeUrl, name });
    setOpenModal(true);
  };

  if (loading) {
    return (
      <Box textAlign="center" mt={10}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 5 }}>
      <Typography variant="h3" fontWeight="bold" mb={3} textAlign={'center'}>
        Applicants Applications
      </Typography>

    {!loading && applications.length === 0 ? (
        <Typography color="grey" textAlign={"center"}>No applications found.</Typography>
      ) : (<Grid container spacing={3}>
        {applications.map((app) => (
          <Grid item xs={12} md={6} key={app._id}>
            <Card elevation={3}>
              <CardContent>
                <Typography fontWeight="bold">
                  Name: {app.name}
                </Typography>
                <Typography>Email: {app.email}</Typography>
                <Typography>Phone: {app.phone}</Typography>
                <Typography>Address: {app.address}</Typography>

                <Typography mt={1} fontWeight="bold">
                  Cover Letter:
                </Typography>
                <Typography variant="body2">
                  {app.coverLetter}
                </Typography>

                <Box mt={2} display="flex" gap={2}>
                  <Button
                    variant="outlined"
                    onClick={() =>
                      openResume(app.resume.url, app.name)
                    }
                  >
                    View Resume
                  </Button>

                  <Button
                    variant="contained"
                    color="error"
                    onClick={() =>
                      dispatch(deleteApplicationRequest(app._id))
                    }
                  >
                    Delete
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>)} 
      

      {/* RESUME MODAL */}
      <ResumeModal
        open={openModal}
        resumeUrl={resumeData.url}
        applicantName={resumeData.name}
        onClose={() => setOpenModal(false)}
      />
    </Container>
  );
};

export default ApplicantsApplications;
