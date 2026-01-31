import { createSlice } from "@reduxjs/toolkit";

const applicationSlice = createSlice({
  name: "application",
  initialState: {
    loading: false,
    listLoading: false,
    deleteLoading: false,
    applications: [],
    success: false,
    error: null,
  },
  reducers: {
    // APPLY JOB
    applyJobRequest: (state) => { state.loading = true; state.error = null; state.success = false; },
    applyJobSuccess: (state) => { state.loading = false; state.success = true; },
    applyJobFailure: (state, action) => { state.loading = false; state.error = action.payload; },

    // GET MY APPLICATIONS
    getMyApplicationsRequest: (state) => { state.listLoading = true; state.error = null; },
    getMyApplicationsSuccess: (state, action) => { state.listLoading = false; state.applications = action.payload; },
    getMyApplicationsFailure: (state, action) => { state.listLoading = false; state.error = action.payload; },

    // DELETE APPLICATION
    deleteApplicationRequest: (state) => { state.deleteLoading = true; state.error = null; },
    deleteApplicationSuccess: (state, action) => { state.deleteLoading = false; state.applications = state.applications.filter(app => app._id !== action.payload); },
    deleteApplicationFailure: (state, action) => { state.deleteLoading = false; state.error = action.payload; },

    resetApplicationState: (state) => { state.success = false; state.error = null; },
  }, 
});

export const { applyJobRequest, applyJobSuccess, applyJobFailure, getMyApplicationsRequest, getMyApplicationsSuccess, getMyApplicationsFailure, deleteApplicationRequest, deleteApplicationSuccess, deleteApplicationFailure, resetApplicationState } = applicationSlice.actions;
export default applicationSlice.reducer;
