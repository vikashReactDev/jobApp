import { createSlice } from "@reduxjs/toolkit";

const jobSlice = createSlice({
    name:"jobs",
    initialState:{  
        jobs:[],
        loading:false,
        error:null,
        selectedJob:null,

    },
    reducers:{
        getjobRequest : (state) =>{
            state.loading = true;
        },
        getjobSuccess : (state,action) =>{
            state.loading = false;
            state.jobs = action.payload;

        },
        getjobFailure : (state,action) => {
            state.loading = false;
            state.error = action.payload;
        },
        selectedJobRequest : (state) => {
            state.loading = true;
        },
        selectedJobSuccess: (state,action) => {
            state.loading = false;
            state.selectedJob = action.payload
            
        },
         selectedJobFailure : (state,action) =>{
            state.loading= false ;
            state.error = action.payload;
         },
         selectedJob: (state,action) => {
            state.selectedJob = action.payload
         }  

    },
});

export  const {getjobRequest,getjobSuccess,getjobFailure,selectedJob,selectedJobRequest,selectedJobSuccess,selectedJobFailure} = jobSlice.actions;
export default jobSlice.reducer;