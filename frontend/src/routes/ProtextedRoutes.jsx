import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { shallowEqual, useSelector } from "react-redux";

const ProtextedRoutes = ({allowedRoles}) => {
  const { user,loading } = useSelector((state) => state.auth,shallowEqual);
  
   
   
  if (loading) return <div>Loading...</div>;

  if(!user){  
    return <Navigate to='/login' replace/>
  }

  if (Array.isArray(allowedRoles) && !allowedRoles.includes(user.role)) {
    
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtextedRoutes;
