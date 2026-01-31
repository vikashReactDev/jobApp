// features/job/jobSaga.js
import { call, put, takeLatest } from "redux-saga/effects";
import axios from "axios";
import api from "../../services/axiosIntance";
import {
  getMyJobsRequest,
  getMyJobsSuccess,
  getMyJobsFailure,
  deleteJobRequest,
  deleteJobSuccess,
  deleteJobFailure,
  updateJobRequest,
  updateJobSuccess,
  updateJobFailure,
} from "./myjobSlice.js";

function* getMyJobs() {
    console.log("Fetching My Jobs...");
  try {
    const res = yield call(
      api.get,"/job/getmyjobs",
      { withCredentials: true }
    );
    console.log("Api data :", res.data);
    yield put(getMyJobsSuccess(res.data.myJobs));
  } catch (error) {
    console.error("Error fetching My Jobs:", error);
    yield put(getMyJobsFailure(error.response?.data?.message));
  }
}

function* deleteJob(action) {
  try {
    yield call(
      axios.delete,
      `http://localhost:4000/api/v1/job/delete/${action.payload}`,
      { withCredentials: true }
    );
    yield put(deleteJobSuccess(action.payload));
  } catch (error) {
    yield put(deleteJobFailure(error.response?.data?.message));
  }
}

function* updateJob(action) {
  try {
    const { id, data } = action.payload;
    yield call(
      axios.put,
      `http://localhost:4000/api/v1/job/update/${id}`,
      data,
      { withCredentials: true }
    );
    yield put(updateJobSuccess());
    yield put(getMyJobsRequest());
  } catch (error) {
    yield put(updateJobFailure(error.response?.data?.message));
  }
}

export function* myjobSaga() {
  yield takeLatest(getMyJobsRequest.type, getMyJobs);
  yield takeLatest(deleteJobRequest.type, deleteJob);
  yield takeLatest(updateJobRequest.type, updateJob);
}
