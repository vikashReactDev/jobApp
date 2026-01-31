import { call, put, takeLatest } from "redux-saga/effects";
import api from "../../services/axiosIntance";
import {
  loginFailed,
  loginRequest,
  loginSuccess,
  logoutFailed,
  logoutReques,
  logoutSuccess,
  registerFailed,
  registerRequest,
  registerSuccess,
  
} from "./authSlice.js";

import { toast } from "react-toastify";

function* loginUser(action) {
//   console.log("saga Payload", action.payload);
//   console.log("saga action", action);
  try {
    const resLogin = yield call(
      api.post,
      "/user/login",
      action.payload,

      {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      },
    );
    // console.log("api data", resLogin.data);
    yield put(loginSuccess(resLogin.data.user));
    //  toast.success("Loagin SuccessFull")
  } catch (error) {
    yield put(loginFailed(error.response?.data?.message || "Login Failed"));
    //   toast.error("Invalid Email or password")
  }
}

function* registerUser(action) {
  try {
    const resRegister = yield call(
      api.post,
      "/user/register",
      action.payload,

      {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      },
    );

    yield put(registerSuccess(resRegister.data.user));
  } catch (error) {
    yield put(registerFailed(error.message));
  }
}

function* logoutUser(action) {
  try {
    const logoutRes = yield call(api.get, "/user/logout", action.payload, {
      headers: { "Content-Type": "application/json" },
      withCredentials: true,
    });
    yield put(logoutSuccess(logoutRes.data.user));
    toast.success("Logout Successfull");
  } catch (error) {
    yield put(logoutFailed(error.message));
    toast.error(error.message);
  }
}

  


export function* authSaga() {
  yield takeLatest(loginRequest.type, loginUser);
  yield takeLatest(registerRequest.type, registerUser);
  yield takeLatest(logoutReques.type, logoutUser);
  
}
