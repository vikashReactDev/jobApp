import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Grid,
  MenuItem,
  TextField,
  Typography,
  Card,
  CardContent,
  InputAdornment,
  Button,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { postJobRequest, resetpostjob } from "../../features/Postjobs/postjobSlice";

// Icons
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import CategoryIcon from "@mui/icons-material/Category";
import PublicIcon from "@mui/icons-material/Public";
import LocationCityIcon from "@mui/icons-material/LocationCity";
import PlaceIcon from "@mui/icons-material/Place";
import PaidIcon from "@mui/icons-material/Paid";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import { FaRupeeSign } from "react-icons/fa";
import { MdOutlinePayment } from "react-icons/md";
import { CategoryOutlined } from "@mui/icons-material";
import { TbCategory } from "react-icons/tb";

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

const Postjobs = () => {
  const dispatch = useDispatch();
  const { loading, success } = useSelector((state) => state.postjob);

  const [form, setForm] = useState({
    title: "",
    category: "",
    country: "",
    city: "",
    location: "",
    description: "",
    salaryType: "Fixed",
    fixedSalary: "",
    salaryFrom: "",
    salaryTo: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let temp = {};
    if (!form.title) temp.title = "Required";
    if (!form.category) temp.category = "Required";
    if (!form.country) temp.country = "Required";
    if (!form.city) temp.city = "Required";
    if (!form.location || form.location.length < 10) temp.location = "Invalid address";
    if (!form.description || form.description.length < 20) temp.description = "Too short";
    if (form.salaryType === "Fixed" && !form.fixedSalary) temp.fixedSalary = "Required";
    if (form.salaryType === "Ranged" && (!form.salaryFrom || !form.salaryTo)) temp.salaryRange = "Required";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) dispatch(postJobRequest(form));
  };

  useEffect(() => {
    if (success) {
      setForm({
        title: "",
        category: "",
        country: "",
        city: "",
        location: "",
        description: "",
        salaryType: "Fixed",
        fixedSalary: "",
        salaryFrom: "",
        salaryTo: "",
      });
      dispatch(resetpostjob());
    }
  }, [success, dispatch]);

  const fieldSX = {
    "& .MuiOutlinedInput-root": {
      height: 60,
      fontSize: "1rem",
      borderRadius: 2,
      bgcolor: "#fff",
      "& .MuiInputAdornment-root svg": {
        fontSize: "1.5rem",
      },
    },
    "& .MuiInputLabel-root": {
      fontSize: "1rem",
    },
    "& .MuiFormHelperText-root": {
      minHeight: 24,
      fontSize: "0.8rem",
    },
    mb: 2,
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f1f5f9", py: 6 }}>
      <Container maxWidth="sm">
        <Card sx={{ borderRadius: 4, boxShadow: 3 }}>
          {/* Header */}
          <Box sx={{ p: 4, bgcolor: "#0f172a", color: "#fff", borderTopLeftRadius: 16, borderTopRightRadius: 16 }}>
            <Typography variant="h5" fontWeight={700}>
              Post a Job
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, mt: 1 }}>
              Fill in the details below to post your job opening
            </Typography>
          </Box>

          <CardContent sx={{ p: 4 }}>
            <form onSubmit={handleSubmit}>
              {/* Job Title */}
              <TextField
                fullWidth
                label="Job Title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                error={!!errors.title}
                helperText={errors.title || " "}
                sx={fieldSX}
                InputProps={{
                  startAdornment: <InputAdornment position="start"><WorkOutlineIcon /></InputAdornment>,
                }}
              />

              {/* Category */}
              <TextField
                select
                fullWidth
                label="Category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                error={!!errors.category}
                helperText={errors.category || " "}
                sx={fieldSX}
                InputProps={{
                  startAdornment: <InputAdornment position="start"><TbCategory/></InputAdornment>,
                }}
              >
                <MenuItem value="">Select Category</MenuItem>
                {categories.map((cat) => (
                  <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                ))}
              </TextField>

              {/* Country */}
              <TextField
                fullWidth
                label="Country"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                error={!!errors.country}
                helperText={errors.country || " "}
                sx={fieldSX}
                InputProps={{
                  startAdornment: <InputAdornment position="start"><PublicIcon /></InputAdornment>,
                }}
              />

              {/* City */}
              <TextField
                fullWidth
                label="City"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                error={!!errors.city}
                helperText={errors.city || " "}
                sx={fieldSX}
                InputProps={{
                  startAdornment: <InputAdornment position="start"><LocationCityIcon /></InputAdornment>,
                }}
              />

              {/* Office Location */}
              <TextField
                fullWidth
                label="Office Location"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                error={!!errors.location}
                helperText={errors.location || " "}
                sx={fieldSX}
                InputProps={{
                  startAdornment: <InputAdornment position="start"><PlaceIcon /></InputAdornment>,
                }}
              />

              {/* Salary Type */}
              <TextField
                select
                fullWidth
                label="Salary Type"
                value={form.salaryType}
                onChange={(e) => setForm({ ...form, salaryType: e.target.value })}
                sx={fieldSX}
                InputProps={{
                  startAdornment: <InputAdornment position="start"><MdOutlinePayment /></InputAdornment>,
                }}
              >
                <MenuItem value="Fixed">Fixed Salary</MenuItem>
                <MenuItem value="Ranged">Ranged Salary</MenuItem>
              </TextField>

              {/* Salary Inputs */}
              {form.salaryType === "Fixed" ? (
                <TextField
                  fullWidth
                  label="Monthly Salary"
                  type="number"
                  value={form.fixedSalary}
                  onChange={(e) => setForm({ ...form, fixedSalary: e.target.value })}
                  error={!!errors.fixedSalary}
                  helperText={errors.fixedSalary || " "}
                  sx={fieldSX}
                  InputProps={{
                    startAdornment: <InputAdornment position="start"><FaRupeeSign /></InputAdornment>,
                  }}
                />
              ) : (
                <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
                  <TextField
                    fullWidth
                    label="Min Salary"
                    type="number"
                    value={form.salaryFrom}
                    onChange={(e) => setForm({ ...form, salaryFrom: e.target.value })}
                    error={!!errors.salaryRange}
                    helperText={errors.salaryRange || " "}
                    sx={{ ...fieldSX, mb: 0 }}
                    InputProps={{
                      startAdornment: <InputAdornment position="start"><FaRupeeSign /></InputAdornment>,
                    }}
                  />
                  <TextField
                    fullWidth
                    label="Max Salary"
                    type="number"
                    value={form.salaryTo}
                    onChange={(e) => setForm({ ...form, salaryTo: e.target.value })}
                    error={!!errors.salaryRange}
                    helperText={errors.salaryRange || " "}
                    sx={{ ...fieldSX, mb: 0 }}
                  />
                </Box>
              )}

              {/* Job Description */}
              <TextField
                fullWidth
                multiline
                rows={6}
                label="Job Description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                error={!!errors.description}
                helperText={errors.description || " "}
                sx={{ ...fieldSX, "& .MuiOutlinedInput-root": { minHeight: 140, fontSize: "1rem" } }}
              />

              {/* Submit Button */}
              <Button
                fullWidth
                variant="contained"
                type="submit"
                onClick={handleSubmit}
                disabled={loading}
                sx={{
                  height: 56,
                  borderRadius: 2,
                  fontWeight: 700,
                  textTransform: "none",
                  fontSize: "1rem",
                  bgcolor: "#2563eb",
                  "&:hover": { bgcolor: "#1d4ed8" },
                  mt: 2,
                }}
              >
                {loading ? "Posting..." : "Publish Job"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default Postjobs;
