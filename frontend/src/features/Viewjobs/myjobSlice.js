// features/job/jobSlice.js
import { createSlice } from "@reduxjs/toolkit";

const myjobSlice = createSlice({
  name: "myjob",
  initialState: {
    myjob: [],
    loading: false,
    error: null,
  },
  reducers: {
    getMyJobsRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    getMyJobsSuccess: (state, action) => {
      state.loading = false;
      state.myjob = action.payload;
    },
    getMyJobsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    deleteJobRequest: (state) => {
      state.loading = true;
    },
    deleteJobSuccess: (state, action) => {
      state.loading = false;
      state.myjob = state.myjob.filter(
        (job) => job._id !== action.payload
      );
    },
    deleteJobFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    updateJobRequest: (state) => {
      state.loading = true;
    },
    updateJobSuccess: (state) => {
      state.loading = false;
    },
    updateJobFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  getMyJobsRequest,
  getMyJobsSuccess,
  getMyJobsFailure,
  deleteJobRequest,
  deleteJobSuccess,
  deleteJobFailure,
  updateJobRequest,
  updateJobSuccess,
  updateJobFailure,
} = myjobSlice.actions;

export default myjobSlice.reducer;
