import React, { Suspense, lazy,useEffect } from "react";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { useDispatch, useSelector } from "react-redux";



const Layout = lazy(() => import("./layout/Applayout.jsx"));
const Signup = lazy(() => import("./pages/common/Register.jsx"));
const Login = lazy(() => import("./pages/common/Login.jsx"));
const Home = lazy(() => import("./pages/home/Home.jsx"));
const AllJobs = lazy(() => import("./pages/jobSeekers/Alljobs.jsx"));
const JobDetails = lazy(() => import("./pages/jobSeekers/JobDetails.jsx"));
const MyApplications = lazy(() => import("./pages/jobSeekers/MyApplications.jsx"));
const Profile = lazy(() => import("./pages/common/Profile.jsx"));
const ProtectedRoute = lazy(() => import("./routes/ProtextedRoutes.jsx"));
const ApplicantApplications = lazy(() => import("./pages/employers/ApplicantsApplications.jsx"));
const Viewjobs = lazy(() => import("./pages/employers/Viewjobs.jsx"));
const Postjobs = lazy(() => import("./pages/employers/Postjobs.jsx"));
const Loader = () => (
   <Box
    sx={{
      height: "70vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <CircularProgress />
  </Box>
);

const App = () => {

  // const dispatch = useDispatch();
  // const {loading} = useSelector((state) => state.auth);

  // useEffect(() => {
  //   dispatch(checkAuthRequest());

  // },[])

  // if(loading) return <Loader/>;
  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        theme="colored"
        limit={2}
      />

      <BrowserRouter>
        <Suspense fallback={<Loader />}>
          <Routes>
            
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Signup />} />

          <Route element={<ProtectedRoute allowedRoles={["Job Seeker", "Employer"]} />}>
            <Route element={<Layout/>}>
              
               <Route element={<ProtectedRoute allowedRoles={["Job Seeker", "Employer"]} />}>
    <Route path="/profile" element={<Profile />} />
  </Route>
              <Route path="/" element={<Home />} />
              <Route path="/jobs" element={<AllJobs />} />
              <Route path="/job-details/:id" element={<JobDetails />} />
              

            
              <Route element={<ProtectedRoute allowedRoles={["Job Seeker"]} />}>
                <Route path="/applications" element={<MyApplications />} />
              </Route>

            
              <Route element={<ProtectedRoute allowedRoles={["Employer"]} />}>
                <Route path="/postjob" element={<Postjobs/>} />
                <Route path="/applicants" element={<ApplicantApplications />} />
                <Route path="/myjobs" element={<Viewjobs />} />
              </Route>
            </Route>
            
          
            <Route/>
          </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </>
  );
};

export default App;
