import { createSlice } from "@reduxjs/toolkit";


const authSlice = createSlice({
    name:"auth",
    initialState:{
        user:null,
        loading:false,
        error:null,
        authtype: null,
        
        
    },
    reducers:{
        loginRequest: (state,action) => {
            state.loading = true;
            state.error  = null;
            state.authtype = "login"
        },
        loginSuccess: (state, action) => {
            state.loading = false;
            state.user = action.payload;
            
        },
        loginFailed : (state,action) => {
            state.loading = false;
            state.error = action.payload;
        },
        registerRequest : (state,action) => {
            state.loading = true;
            state.error = null;
            state.authtype = "register"

        },
        registerSuccess : (state,action) => {
            state.loading = false;
            state.user = action.payload;
        },
        registerFailed: (state,action) => {
            state.loading = false;
            state.error= action.payload;
        },
        logoutReques: (state,action) => {
            state.loading = true;
            state.error = null;
            state.authtype = "logout"
        },
        logoutSuccess: (state) => {
               state.loading = false;
               state.user = null;
               state.error= null;
               state.authtype = null;
        },
        logoutFailed : (state,action) => {
            state.loading= false;
            state.error = action.payload;
        }

        
    },
    
});

export const { loginRequest,loginSuccess, loginFailed,
    registerRequest,registerSuccess,registerFailed,logoutReques,
     logoutSuccess,logoutFailed,
} = authSlice.actions;
export default authSlice.reducer;