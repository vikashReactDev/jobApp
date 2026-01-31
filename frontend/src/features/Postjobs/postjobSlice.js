import { createSlice } from "@reduxjs/toolkit";

const postjobSlice = createSlice({
  name: "postjob",
  initialState: {
    loading: false,
    error: null,
    success: false,
  },
  reducers: {
    postJobRequest: (state) => {
      state.loading = true;
      state.error = null;
      state.success = false;
    },
    postJobSuccess: (state,) => {
      state.loading = false;
       state.success = true;
    },
    postJobFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    resetpostjob: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
    },
  },
});

export const {
  postJobRequest,
  postJobSuccess,
  postJobFail,
    resetpostjob,
} = postjobSlice.actions;

export default postjobSlice.reducer;
