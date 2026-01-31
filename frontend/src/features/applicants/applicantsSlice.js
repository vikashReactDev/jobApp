import { createSlice } from "@reduxjs/toolkit";

const applicantsSlice = createSlice({
  name: "applications",
  initialState: {
    loading: false,
    applications: [],
    error: null,
  },
  reducers: {
    getApplicationsRequest: (state) => {
      state.loading = true;
    },
    getApplicationsSuccess: (state, action) => {
      state.loading = false;
      state.applications = action.payload;
    },
    getApplicationsFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    deleteApplicationRequest: (state) => {
      state.loading = true;
    },
    deleteApplicationSuccess: (state, action) => {
      state.loading = false;
      state.applications = state.applications.filter(
        (app) => app._id !== action.payload
      );
    },
    deleteApplicationFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  getApplicationsRequest,
  getApplicationsSuccess,
  getApplicationsFail,
  deleteApplicationRequest,
  deleteApplicationSuccess,
  deleteApplicationFail,
} = applicantsSlice.actions;

export default applicantsSlice.reducer;
