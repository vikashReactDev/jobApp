import React from "react";
import { Skeleton, Card, CardContent } from "@mui/material";

const JobSkeleton = () => {
  return (
    <Card sx={{ height: "100%" ,width: "100%" }}>
      <CardContent>
        <Skeleton variant="text" height={30} />
        <Skeleton variant="text" />
        <Skeleton variant="text" />
        <Skeleton variant="rectangular" height={80} />
      </CardContent>
    </Card>
  );
};

export default JobSkeleton;
