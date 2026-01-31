import React, { useState, useEffect, useRef } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  MenuItem,
  IconButton,
  InputAdornment,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { DriveFileRenameOutline, Email, Password, Person, Phone, Visibility, VisibilityOff } from "@mui/icons-material";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { registerRequest } from "../../features/auths/authSlice";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const dispatch = useDispatch();
  const { loading, user, error, authtype } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const hasNavigated = useRef(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: { name: "", email: "", password: "", phone: "", role: "" },
    validationSchema: Yup.object({
      name: Yup.string().min(2, "Minimum 2 characters").required("Name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string().min(6, "Minimum 6 characters").required("Password is required"),
      phone: Yup.string()
        .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
        .required("Phone is required"),
      role: Yup.string().oneOf(["Job Seeker", "Employer"]).required("Role is required"),
    }),
    onSubmit: (values) => dispatch(registerRequest(values)),
  });

  useEffect(() => {
    if (user && authtype === "register" && !hasNavigated.current) {
      hasNavigated.current = true;
      toast.success("Register Successful");
      navigate("/", { replace: true });
    }
    if (error) toast.error(error);
  }, [user, error, authtype, navigate]);

  const { handleChange, handleBlur, handleSubmit, values, touched, errors } = formik;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#f1f5f9",
        px: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          width: "100%",
          maxWidth: 1000,
          borderRadius: 3,
          overflow: "hidden",
          minHeight: 500,
        }}
      >
        {/* LEFT IMAGE */}
        {!isMobile && (
          <Box
            sx={{
              flex: 1,
              bgcolor: "#0f172a",
              color: "#fff",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              p: 4,
            }}
          >
            <Typography variant="h4" fontWeight={700} mb={1}>
              Join Us Today 🚀
            </Typography>
            <Typography sx={{ opacity: 0.8 }}>Find jobs or hire talent easily</Typography>
            <Box
              component="img"
              src="/register.png"
              alt="register"
              sx={{ width: "80%", maxWidth: 300, mt: 4, objectFit: "contain" }}
            />
          </Box>
        )}

        {/* RIGHT FORM */}
        <Box
          sx={{
            flex: 1,
            p: 4,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Typography variant="h5"  fontWeight={700} mb={3} textAlign="center">
            Create Your Account
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Name"
              name="name"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              InputProps={{
                startAdornment:(
                  <InputAdornment position="start">
                    <DriveFileRenameOutline/>
                  </InputAdornment>
                )
              }}
              error={touched.name && Boolean(errors.name)}
              helperText={touched.name && errors.name}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Email"
              name="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.email && Boolean(errors.email)}
              helperText={touched.email && errors.email}
              sx={{ mb: 2 }}
               InputProps={{
    startAdornment: (
      <InputAdornment position="start">
        <Email />
      </InputAdornment>
    ),
  }}
            />
            <TextField
              fullWidth
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.password && Boolean(errors.password)}
              helperText={touched.password && errors.password}
              sx={{ mb: 2 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Password/>
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <TextField
              fullWidth
              label="Phone"
              name="phone"
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.phone && Boolean(errors.phone)}
              helperText={touched.phone && errors.phone}
              sx={{ mb: 2 }}
              InputProps={{
    startAdornment: (
      <InputAdornment position="start">
        <Phone/>
      </InputAdornment>
    ),
  }}
            />
            <TextField
              fullWidth
              select
              label="Role"
              name="role"
              value={values.role}
              onChange={handleChange}
              onBlur={handleBlur}
              InputProps={{
                startAdornment:(
                  <InputAdornment position="start">
                    <Person/>
                  </InputAdornment>
                )
              }}
              error={touched.role && Boolean(errors.role)}
              helperText={touched.role && errors.role}
              sx={{ mb: 3 }}
            >
              <MenuItem value="">Select Role</MenuItem>
              <MenuItem value="Job Seeker">Job Seeker</MenuItem>
              <MenuItem value="Employer">Employer</MenuItem>
            </TextField>

            <Button fullWidth type="submit" variant="contained" sx={{ height: 48, fontWeight: 700 }} disabled={loading}>
              {loading ? "Registering..." : "Register"}
            </Button>
          </form>

          <Typography mt={2} textAlign="center" variant="body2">
            Already have an account?
            <Link to="/login" style={{ marginLeft: 6, color: "#2563eb", fontWeight: 600 }}>
              Login here
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default Register;
