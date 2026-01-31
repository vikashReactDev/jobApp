import { call, put, takeLatest } from "redux-saga/effects";
import api from "../../services/axiosIntance";
import {
  getApplicationsRequest,
  getApplicationsSuccess,
  getApplicationsFail,
  deleteApplicationRequest,
  deleteApplicationSuccess,
  deleteApplicationFail,
} from "./applicantsSlice";
import { toast } from "react-toastify";

function* getApplications() {
  try {
    const res = yield call(
      api.get,
      "/application/employer/getall",
      { withCredentials: true }
    );
    yield put(getApplicationsSuccess(res.data.applications));
  } catch (error) {
    yield put(
      getApplicationsFail(error.response?.data?.message)
    );
    toast.error("Failed to load applications");
  }
}

function* deleteApplication(action) {
  try {
    yield call(
      api.delete,
      `/application/delete/${action.payload}`,
      { withCredentials: true }
    );
    yield put(deleteApplicationSuccess(action.payload));
    toast.success("Application deleted successfully");
  } catch (error) {
    yield put(
      deleteApplicationFail(error.response?.data?.message)
    );
    toast.error("Delete failed");
  }
}

export  function* applicantsSaga() {
  yield takeLatest(getApplicationsRequest.type, getApplications);
  yield takeLatest(deleteApplicationRequest.type, deleteApplication);
}
