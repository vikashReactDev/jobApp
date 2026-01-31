import { call, put, takeLatest } from "redux-saga/effects";
import {
  postJobRequest,
  postJobSuccess,
  postJobFail,
} from "./postjobSlice";
import { toast } from "react-toastify";
import api from "../../services/axiosIntance";

function* postJob(action) {
  
  try {
    console.log("Payload received in saga:", action.payload);
    const res = yield call(api.post, "/job/post", action.payload,
      {  withCredentials:true,
        headers: { "Content-Type": "application/json" },
      }
    );

    if(res.data.success){
      yield put(postJobSuccess());
       toast.success("Job Created Successfully");
    }
  } catch (err) {
    console.error("Error in postJob saga:", err);

    const message = err.response?.data?.message || "Job creation failed";
    yield put(postJobFail(message));
    toast.error(message);
  }
}

export  function* postjobSaga() {
  yield takeLatest(postJobRequest.type, postJob);
}
