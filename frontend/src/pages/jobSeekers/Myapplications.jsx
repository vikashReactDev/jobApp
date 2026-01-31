import React, { useEffect, useState, useCallback } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Stack,
  CircularProgress,
  Dialog,
  DialogContent,
  Box,
  Chip,
  Divider,
  IconButton,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { useDispatch, useSelector, shallowEqual } from "react-redux";
import {
  getMyApplicationsRequest,
  deleteApplicationRequest,
  resetApplicationState,
} from "../../features/appliactions/applicationSlice";
import { toast } from "react-toastify";

const statusColor = (status) => {
  switch (status) {
    case "Accepted":
      return "success";
    case "Rejected":
      return "error";
    default:
      return "warning";
  }
};

const Myapplications = () => {
  const dispatch = useDispatch();

  const {
    applications,
    listLoading,
    deleteLoading,
    error,
    deleteSuccess,
  } = useSelector(
    (state) => ({
      applications: state.application.applications,
      listLoading: state.application.listLoading,
      deleteLoading: state.application.deleteLoading,
      deleteSuccess: state.application.deleteSuccess,
      error: state.application.error,
    }),
    shallowEqual
  );

  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");

  /* -------- FETCH -------- */
  useEffect(() => {
    dispatch(getMyApplicationsRequest());
  }, [dispatch]);

  /* -------- FEEDBACK -------- */
  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(resetApplicationState());
    }
    if (deleteSuccess) {
      toast.success("Application deleted successfully ✅");
      dispatch(resetApplicationState());
    }
  }, [error, deleteSuccess, dispatch]);

  /* -------- HANDLERS -------- */
  const openPreview = useCallback((url) => {
    setPreviewUrl(url);
    setPreviewOpen(true);
  }, []);

  const closePreview = useCallback(() => {
    setPreviewOpen(false);
    setPreviewUrl("");
  }, []);

  const handleDelete = useCallback(
    (id) => {
      toast.success("Deleted successfully");
      dispatch(deleteApplicationRequest(id));
    },
    [dispatch]
  );

  /* -------- LOADING -------- */
  if (listLoading) {
    return (
      <Container sx={{ mt: 10, textAlign: "center" }}>
        <CircularProgress />
        <Typography mt={2} color="text.secondary">
          Loading your applications...
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 6, mb: 8 }}>
      <Typography
        variant="h4"
        fontWeight="bold"
        mb={4}
        textAlign="center"
      >
        My Applications
      </Typography>

      {/* -------- EMPTY -------- */}
      {applications.length === 0 ? (
        <Box textAlign="center" mt={6}>
          <Typography color="text.secondary">
            You haven’t applied to any jobs yet.
          </Typography>
        </Box>
      ) : (
        <Stack spacing={3}>
          {applications.map((app) => {
            const resumeUrl = app.resume?.url || "";

            return (
              <Card key={app._id} elevation={3}>
                <CardContent>
                  {/* ---- HEADER ---- */}
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={2}
                  >
                    <Typography fontWeight="600">
                      {app.name}
                    </Typography>

                    <Chip
                      label={app.status || "Pending"}
                      color={statusColor(app.status)}
                      size="small"
                    />
                  </Stack>

                  <Divider sx={{ mb: 2 }} />

                  {/* ---- DETAILS ---- */}
                  <Stack spacing={0.8}>
                    <Typography variant="body2">
                      <b>Email:</b> {app.email}
                    </Typography>
                    <Typography variant="body2">
                      <b>Phone:</b> {app.phone}
                    </Typography>
                    <Typography variant="body2">
                      <b>Address:</b> {app.address}
                    </Typography>
                    <Typography variant="body2">
                      <b>Cover Letter:</b>{" "}
                      <Typography component="span" color="text.secondary">
                        {app.coverLetter}
                      </Typography>
                    </Typography>
                  </Stack>

                  {/* ---- ACTIONS ---- */}
                  <Stack
                    direction="row"
                    spacing={1}
                    mt={3}
                    justifyContent="flex-end"
                  >
                    <IconButton
                      color="primary"
                      onClick={() => openPreview(resumeUrl)}
                      disabled={!resumeUrl}
                    >
                      <VisibilityIcon />
                    </IconButton>

                    <IconButton
                      color="primary"
                      component="a"
                      href={resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      disabled={!resumeUrl}
                    >
                      <OpenInNewIcon />
                    </IconButton>

                    <IconButton
                      color="error"
                      onClick={() => handleDelete(app._id)}
                      disabled={deleteLoading}
                    >
                      <DeleteOutlineIcon />
                    </IconButton>
                  </Stack>
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      )}

      {/* -------- RESUME PREVIEW -------- */}
      <Dialog
        open={previewOpen}
        onClose={closePreview}
        maxWidth="md"
        fullWidth
      >
        <DialogContent>
          {previewUrl ? (
            <Box
              component="img"
              src={previewUrl}
              alt="Resume"
              sx={{
                width: "100%",
                maxHeight: "80vh",
                objectFit: "contain",
              }}
            />
          ) : (
            <Typography>No resume available</Typography>
          )}
        </DialogContent>
      </Dialog>
    </Container>
  );
};

export default React.memo(Myapplications);
