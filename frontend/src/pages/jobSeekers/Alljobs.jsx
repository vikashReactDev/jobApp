import React, { useEffect, useState, useMemo, useCallback } from "react";
import { useDispatch, useSelector, shallowEqual } from "react-redux";
import { getjobRequest } from "../../features/jobs/jobSlice";
import JobsCard from "./JobsCard";
import {
  Typography,
  Container,
  Grid,
  Box,
  Pagination,
} from "@mui/material";
import JobSkeleton from "../common/JobSkeleton";

const JOBS_PER_PAGE = 10;

const Alljobs = () => {
  const dispatch = useDispatch();

  const { jobs, loading } = useSelector(
    (state) => ({
      jobs: state.jobs.jobs,
      loading: state.jobs.loading,
    }),
    shallowEqual
  );

  const [page, setPage] = useState(1);

  useEffect(() => {
    dispatch(getjobRequest());
  }, [dispatch]);

  /* 🔥 Memoized Pagination Calculation */
  const { currentJobs, totalPages } = useMemo(() => {
    if (!Array.isArray(jobs)) {
      return { currentJobs: [], totalPages: 0 };
    }

    const total = Math.ceil(jobs.length / JOBS_PER_PAGE);
    const startIndex = (page - 1) * JOBS_PER_PAGE;
    const endIndex = startIndex + JOBS_PER_PAGE;

    return {
      currentJobs: jobs.slice(startIndex, endIndex),
      totalPages: total,
    };
  }, [jobs, page]);

  /* 🔥 Stable Handler */
  const handlePageChange = useCallback((_, value) => {
    setPage(value);
  }, []);

  const skeletons = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, index) => (
        <Grid  size={{xs:12,sm:6, md:3}} key={index}>
          <JobSkeleton />
        </Grid>
      )),
    []
  );
  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4"  mb={3} fontWeight={600} textAlign={"center"}>
        All Available Jobs
      </Typography>

      <Grid container spacing={3} alignItems="stretch">
        {loading ? (
          skeletons
        ) : currentJobs.length > 0 ? (
          currentJobs.map((job) => (
            <Grid
              size={{xs:12,sm:6, md:3}}
              key={job._id}
              sx={{ display: "flex" }}
            >
              <JobsCard job={job} />
            </Grid>
          ))
        ) : (
          <Typography>No jobs found</Typography>
        )}
      </Grid>

      {totalPages > 1 && (
        <Box display="flex" justifyContent="center" mt={5}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            shape="rounded"
            size="large"
          />
        </Box>
      )}
    </Container>
  );
};

export default React.memo(Alljobs);
