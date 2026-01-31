import { call, put, select, takeLatest } from "redux-saga/effects";
import api from "../../services/axiosIntance";
import {
  applyJobRequest, applyJobSuccess, applyJobFailure,
  getMyApplicationsRequest, getMyApplicationsSuccess, getMyApplicationsFailure,
  deleteApplicationRequest, deleteApplicationSuccess, deleteApplicationFailure
} from "./applicationSlice";

const selectRole = state => state.auth.user?.role;
function* applyJobSaga(action) {
  try {
    yield call(api.post, "/application/post", action.payload, {
      headers: { "Content-Type": "multipart/form-data" },
      withCredentials: true,
    });
    yield put(applyJobSuccess());
    yield put(getMyApplicationsRequest()); // refresh applications
  } catch (error) {
    yield put(applyJobFailure(error.response?.data?.message || "Apply failed"));
  }
}


function* getMyApplicationsSaga() {
  try {
    const role = yield select(selectRole);
    const url = role === "Job Seeker" ? "/application/jobseeker/getall" : "/application/employer/getall";
    const res = yield call(api.get, url, { withCredentials: true });
    yield put(getMyApplicationsSuccess(res.data.applications));
  } catch (error) {
    yield put(getMyApplicationsFailure(error.message));
  }
}


function* deleteApplicationSaga(action) {
  try {
    yield call(api.delete, `/application/delete/${action.payload}`, { withCredentials: true });
    yield put(deleteApplicationSuccess(action.payload));
  } catch (error) {
    yield put(deleteApplicationFailure(error.message));
  }
}

export function* applicationSaga() {
  yield takeLatest(applyJobRequest.type, applyJobSaga);
  yield takeLatest(getMyApplicationsRequest.type, getMyApplicationsSaga);
  yield takeLatest(deleteApplicationRequest.type, deleteApplicationSaga);
}
