import React, { useMemo, useState } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  Box,
  Typography,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  Tooltip,
  useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import WorkIcon from "@mui/icons-material/Work";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonIcon from "@mui/icons-material/Person";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch, shallowEqual } from "react-redux";
import { motion } from "framer-motion";
import { logoutReques } from "../features/auths/authSlice";

const MotionButton = motion(Button);


const getAvatarText = (user) => {
  if (user?.name) return user.name.slice(0, 2).toUpperCase();
  if (user?.email) return user.email[0].toUpperCase();
  return "U";
};

const Navbar = () => {

  console.log("Navbar Rendered");
  const { user,loading } = useSelector((state) => state.auth, shallowEqual);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const isMobile = useMediaQuery("(max-width:900px)");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  if(loading) return null;

  const menuOpen = Boolean(anchorEl);


  /* 🔹 Menu config */
  const common = useMemo(
    () => [
      { label: "Home", path: "/" },
      { label: "All Jobs", path: "/jobs" },
    ],
    []
  );

  const jobSeeker = useMemo(
    () => [{ label: "My Applications", path: "/applications" }],
    []
  );

  const employer = useMemo(
    () => [
      { label: "Applicant's Applications", path: "/applicants" },
      { label: "Post New Job", path: "/postjob" },
      { label: "View Your Jobs", path: "/myjobs" },
    ],
    []
  );

  const links = useMemo(() => {
    if (!user) return common;
    return user.role === "Employer"
      ? [...common, ...employer]
      : [...common, ...jobSeeker];
  }, [user]);

  const handleLogout = () => {
    setAnchorEl(null);
    dispatch(logoutReques());
    navigate("/login", { replace: true });
  };
   

  // if (!user) return null;

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <AppBar position="sticky" sx={{boxShadow:"none",backgroundColor:"#49AB81"}}>
        <Toolbar sx={{ justifyContent: "space-between",backgroundColor:"#49AB81" }}>
          {/* 🔵 LEFT – Logo */}
          <Box
            component={NavLink}
            to="/"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <WorkIcon />
            <Typography fontWeight={700}>JobPortal</Typography>
          </Box>

          {/* 🖥️ DESKTOP MENU */}
          {!isMobile && (
            <Box display="flex" alignItems="center" gap={2}>
              {links.map((l) => {
                const isActive = location.pathname === l.path;

                return (
                  <MotionButton
                    key={l.path}
                    component={NavLink}
                    to={l.path}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    sx={{
                      color: isActive ? "secondary.main" : "white",
                      textTransform: "none",
                      fontWeight: isActive ? 700 : 500,
                      position: "relative",

                      "&::after": {
                        content: '""',
                        position: "absolute",
                        width: isActive ? "100%" : "0%",
                        height: "2px",
                        bottom: 0,
                        left: 0,
                        backgroundColor: isActive
                          ? "secondary.main"
                          : "white",
                        transition: "0.3s",
                      },

                      "&:hover::after": {
                        width: "100%",
                      },
                    }}
                  >
                    {l.label}
                  </MotionButton>
                );
              })}

              {/* 👤 Avatar */}
              {user && (<motion.div whileTap={{ scale: 0.9 }}>
                <Tooltip title="Account">
                  <Avatar
                    onClick={(e) => setAnchorEl(e.currentTarget)}
                    sx={{
                      bgcolor: "secondary.main",
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    {getAvatarText(user)}
                  </Avatar>
                </Tooltip>
              </motion.div>)}
              
            </Box>
          )}

          {/* 📱 MOBILE MENU ICON */}
          {isMobile && (
            <IconButton color="inherit" onClick={() => setDrawerOpen(true)}>
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* ================= AVATAR DROPDOWN ================= */}
      <Menu
        anchorEl={anchorEl}
        open={menuOpen}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MenuItem disabled>
          {user?.name || user?.email}
        </MenuItem>

        <Divider />

        <MenuItem
          component={NavLink}
          to="/profile"
          onClick={() => setAnchorEl(null)}
        >
          <PersonIcon fontSize="small" sx={{ mr: 1 }} />
          View Profile
        </MenuItem>

        <MenuItem onClick={handleLogout}>
          <LogoutIcon fontSize="small" sx={{ mr: 1 }} />
          Logout
        </MenuItem>
      </Menu>

      {/* ================= MOBILE DRAWER ================= */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box width={260} p={2}>
          <List>
            {links.map((l) => {
              const isActive = location.pathname === l.path;

              return (
                <ListItem
                  key={l.path}
                  component={NavLink}
                  to={l.path}
                  onClick={() => setDrawerOpen(false)}
                  sx={{
                    fontWeight: isActive ? 700 : 500,
                    bgcolor: isActive ? "action.selected" : "transparent",
                    borderRadius: 1,
                    "&:hover": {
                      bgcolor: "action.hover",
                    },
                  }}
                >
                  {l.label}
                </ListItem>
              );
            })}

            <Divider sx={{ my: 1 }} />

            <ListItem
              component={NavLink}
              to="/profile"
              onClick={() => setDrawerOpen(false)}
            >
              <PersonIcon sx={{ mr: 1 }} />
              Profile
            </ListItem>

            <ListItem
              onClick={handleLogout}
              sx={{ color: "error.main", cursor: "pointer" }}
            >
              <LogoutIcon sx={{ mr: 1 }} />
              Logout
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default React.memo(Navbar);
