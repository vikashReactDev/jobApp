import React, { useEffect, useCallback, useRef } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  Stack,
  CircularProgress,
  IconButton,
  Typography,
  Chip,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import { useDispatch, useSelector, shallowEqual } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  applyJobRequest,
  resetApplicationState,
} from "../../features/appliactions/applicationSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const FILE_TYPES = ["image/png", "image/jpeg", "image/webp"];
const MAX_SIZE = 2 * 1024 * 1024;

const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string().required("Phone number is required"),
  address: Yup.string().required("Address is required"),
  coverLetter: Yup.string().required("Cover letter is required"),
  resume: Yup.mixed()
    .required("Resume is required")
    .test("fileCheck", "Invalid file", (file) => {
      if (!file) return false;
      if (!FILE_TYPES.includes(file.type)) return false;
      if (file.size > MAX_SIZE) return false;
      return true;
    }),
});

const ApplyJobModal = ({ open, setOpen, jobId }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  

  const { loading, success, error } = useSelector(
    (state) => ({
      loading: state.application.loading,
      success: state.application.success,
      error: state.application.error,
    }),
    shallowEqual
  );

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      coverLetter: "",
      resume: null,
    },
    validationSchema,
    validateOnChange: false, // 🔥 BIG BOOST
    validateOnBlur: false,   // 🔥 BIG BOOST
    onSubmit: (values) => {
      if (!jobId) {
        toast.error("Job not found!");
        return;
      }

      const formData = new FormData();
      Object.entries(values).forEach(([key, value]) =>
        formData.append(key, value)
      );
      formData.append("jobId", jobId);

      dispatch(applyJobRequest(formData));
    },
  });

  /* 🔥 Stable handlers */
  const handleClose = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  const handleFileChange = useCallback(
    (e) => {
      formik.setFieldValue("resume", e.target.files[0]);
    },
    [formik]
  );

  /* 🔥 SUCCESS / ERROR EFFECT */
  useEffect(() => {
    if(!success && !error) return;

    if (success) {
      toast.success("Application submitted successfully 🎉");
      formik.resetForm();
      dispatch(resetApplicationState());
      setOpen(false);
      navigate("/jobs", { replace: true });
    }

    if (error) {
      toast.error(error);
      dispatch(resetApplicationState());
    }
  }, [success, error, dispatch, navigate, setOpen]);

  return (
    <Dialog
      open={open}
      fullWidth
      maxWidth="sm"
      onClose={(e, reason) => {
        if (reason === "backdropClick" || reason === "escapeKeyDown") return;
        handleClose();
      }}
    >
      <DialogTitle
        sx={{ display: "flex", justifyContent: "space-between" , alignItems:"center"}}
      >
        Application Form
        <IconButton onClick={handleClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <form onSubmit={formik.handleSubmit}>
          <Stack spacing={2}>
            <TextField label="Full Name" {...formik.getFieldProps("name")} />
            <TextField label="Email" {...formik.getFieldProps("email")} />
            <TextField label="Phone Number" {...formik.getFieldProps("phone")} />
            <TextField label="Address" {...formik.getFieldProps("address")} />

            <TextField
              label="Cover Letter"
              multiline
              rows={4}
              {...formik.getFieldProps("coverLetter")}
            />

            <Button variant="outlined" component="label">
              Upload Resume
              <input type="file" hidden onChange={handleFileChange} />
            </Button>

            <Typography variant="caption" color="text.secondary">
              Supported formats: PNG, JPEG, WEBP | Max size: 2MB
            </Typography>

            {formik.values.resume && (
              <Chip
                icon={<InsertDriveFileIcon />}
                label={formik.values.resume.name}
                onDelete={() => formik.setFieldValue("resume", null)}
              />
            )}

            {formik.errors.resume && (
              <Typography color="error" variant="caption">
                {formik.errors.resume}
              </Typography>
            )}

            <Button
              type="submit"
              variant="contained"
              disabled={loading}
            >
              {loading ? (
                <CircularProgress size={22} color="inherit" />
              ) : (
                "Submit Application"
              )}
            </Button>
          </Stack>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default React.memo(ApplyJobModal);
