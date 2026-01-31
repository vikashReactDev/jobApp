import React, { useState, useEffect } from "react";
import {
  TextField,
  Box,
  Typography,
  MenuItem,
  IconButton,
  InputAdornment,
  useMediaQuery,
  CircularProgress,
  Button,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Work,
} from "@mui/icons-material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { loginRequest } from "../../features/auths/authSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
  const { user, loading, error, authtype } = useSelector(
    (state) => state.auth
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const isMobile = useMediaQuery("(max-width:900px)");

  const formik = useFormik({
    initialValues: {
      role: "",
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      role: Yup.string()
        .oneOf(["Job Seeker", "Employer"])
        .required("Role is required"),
      email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),
      password: Yup.string()
        .min(6, "Minimum 6 characters")
        .required("Password is required"),
    }),
    onSubmit: (values) => {
      dispatch(loginRequest(values));
    },
  });

  const {
    handleSubmit,
    handleChange,
    handleBlur,
    values,
    errors,
    touched,
  } = formik;

  useEffect(() => {
    if (user && authtype === "login") {
      toast.success("Login successful 🎉");
      navigate("/", { replace: true });
    }

    if (error) {
      toast.error(error);
    }
  }, [user, error, authtype, navigate]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        background:
          "linear-gradient(135deg, #f4f6f8 0%, #e3f2fd 100%)",
      }}
    >
      {/* LEFT IMAGE */}
      {!isMobile && (
        <Box
          sx={{
            flex: 1,
            backgroundImage: "url(/login.png)",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      )}

      {/* RIGHT FORM */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 2,
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: 420,
            bgcolor: "background.paper",
            borderRadius: 4,
            p: 4,
            boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
          }}
        >
          <Typography variant="h4" fontWeight={700} align="center">
            Login in Account
          </Typography>

          <Typography
            variant="body2"
            align="center"
            color="text.secondary"
            mb={3}
          >
            Login to continue
          </Typography>

          <form onSubmit={handleSubmit} noValidate>
            {/* ROLE */}
            <TextField
              fullWidth
              select
              label="Role"
              name="role"
              value={values.role}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.role && Boolean(errors.role)}
              helperText={touched.role && errors.role}
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Work />
                  </InputAdornment>
                ),
              }}
            >
              <MenuItem value="" disabled>
                Select Role
              </MenuItem>
              <MenuItem value="Job Seeker">Job Seeker</MenuItem>
              <MenuItem value="Employer">Employer</MenuItem>
            </TextField>

            {/* EMAIL */}
            <TextField
              fullWidth
              label="Email"
              name="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.email && Boolean(errors.email)}
              helperText={touched.email && errors.email}
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email />
                  </InputAdornment>
                ),
              }}
            />

            {/* PASSWORD */}
            <TextField
              fullWidth
              label="Password"
              name="password"
              autoComplete="current-password"
              type={showPassword ? "text" : "password"}
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.password && Boolean(errors.password)}
              helperText={touched.password && errors.password}
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() =>
                        setShowPassword((prev) => !prev)
                      }
                      edge="end"
                    >
                      {showPassword ? (
                        <VisibilityOff />
                      ) : (
                        <Visibility />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {/* SUBMIT */}
            <Button
              fullWidth
              type="submit"
              variant="contained"
              disabled={loading}
              sx={{
                mt: 3,
                py: 1.4,
                fontWeight: 600,
              }}
            >
              {loading ? (
                <CircularProgress size={22} sx={{ color: "#fff" }} />
              ) : (
                "Login"
              )}
            </Button>
          </form>

          {/* REGISTER LINK */}
          <Typography
            variant="body2"
            align="center"
            mt={3}
            sx={{
              cursor: "pointer",
              color: "primary.main",
              fontWeight: 500,
            }}
            onClick={() => navigate("/register")}
          >
            Don’t have an account? Register
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Login;
